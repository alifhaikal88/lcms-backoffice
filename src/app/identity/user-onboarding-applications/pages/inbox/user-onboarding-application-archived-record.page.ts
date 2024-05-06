import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {UserOnboardingApplicationRecordSummaryResult} from "@app/shared/models/user-onboarding-application.model";
import {
    UserOnboardingApplicationState
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.state";
import {
    selectUserOnboardingApplicationRecordResult
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.selector";
import {
    findArchivedUserOnboardingApplicationsAction
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-onboarding-application-archived-record-page',
    templateUrl: './user-onboarding-application-archived-record.page.html',
})
export class UserOnboardingApplicationArchivedRecordPage implements OnInit, OnDestroy {

    userOnboardingApplicationRecordResult$!: Observable<UserOnboardingApplicationRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<UserOnboardingApplicationState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.userOnboardingApplicationRecordResult$ = this.store.pipe(select(selectUserOnboardingApplicationRecordResult));
        this.userOnboardingApplicationRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/registry/user-onboarding-applications/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedUserOnboardingApplicationsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            page: 1,
        }));
    }

    resetSearchForm() {
        this.searchForm.reset({
            filter: '',
            flowState: ' ',
            fromDate: new Date(new Date().getFullYear(), 0),
            toDate: new Date()
        });
        this.focusOnInput();
        // this.hasSearch = false;
        this.search();
    }

    // private focusOnInput() {
    //     setTimeout(() => {
    //         this.filterElm.nativeElement.focus();
    //     }, 0);
    // }

    focusOnInput() {
    }

    loadArchivedRecords($event: any) {
        // if (this.hasSearch) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findArchivedUserOnboardingApplicationsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            page: page,
        }));
        // }
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}
