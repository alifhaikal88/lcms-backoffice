import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {UserTransferApplicationRecordSummaryResult} from "@app/shared/models/user-transfer-application.model";
import {
    UserTransferApplicationState
} from "@app/identity/user-transfer-applications/store/user-transfer-application.state";
import {
    selectUserTransferApplicationRecordResult
} from "@app/identity/user-transfer-applications/store/user-transfer-application.selector";
import {
    findArchivedUserTransferApplicationsAction
} from "@app/identity/user-transfer-applications/store/user-transfer-application.action";

@UntilDestroy()
@Component({
    selector: 'lcms-user-transfer-application-archived-record-page',
    templateUrl: './user-transfer-application-archived-record.page.html',
})
export class UserTransferApplicationArchivedRecordPage implements OnInit, OnDestroy {

    userTransferApplicationRecordResult$!: Observable<UserTransferApplicationRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<UserTransferApplicationState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.userTransferApplicationRecordResult$ = this.store.pipe(select(selectUserTransferApplicationRecordResult));
        this.userTransferApplicationRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/registry/user-transfer-applications/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedUserTransferApplicationsAction({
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
        this.store.dispatch(findArchivedUserTransferApplicationsAction({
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
