import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {ContributionVerificationRecordSummaryResult} from "@app/shared/models/contribution-verification.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {
    selectContributionVerificationRecordResult
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    ContributionVerificationState
} from "@app/deposit/contribution-verifications/store/contribution-verification.state";
import {
    findArchivedContributionVerificationsAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-archived-record-page',
    templateUrl: './contribution-verification-archived-record.page.html',
})
export class ContributionVerificationArchivedRecordPage implements OnInit, OnDestroy {

    contributionVerificationRecordResult$!: Observable<ContributionVerificationRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<ContributionVerificationState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.contributionVerificationRecordResult$ = this.store.pipe(select(selectContributionVerificationRecordResult));
        this.contributionVerificationRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/deposit/contribution-verifications/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedContributionVerificationsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: this.limit,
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
        this.limit = +$event.row || 10 ;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findArchivedContributionVerificationsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: this.limit,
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
