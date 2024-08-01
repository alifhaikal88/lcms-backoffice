import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {WithdrawalAmendmentRecordSummaryResult} from "@app/shared/models/withdrawal-amendment.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {
    selectWithdrawalAmendmentRecordResult
} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.selector";
import {WithdrawalAmendmentState} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.state";
import {
    findArchivedWithdrawalAmendmentsAction
} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-archived-record-page',
    templateUrl: './withdrawal-amendment-archived-record.page.html',
})
export class WithdrawalAmendmentArchivedRecordPage implements OnInit, OnDestroy {

    withdrawalAmendmentRecordResult$!: Observable<WithdrawalAmendmentRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;

    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<WithdrawalAmendmentState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.withdrawalAmendmentRecordResult$ = this.store.pipe(select(selectWithdrawalAmendmentRecordResult));
        this.withdrawalAmendmentRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/withdrawal/withdrawal-amendments/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedWithdrawalAmendmentsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit:100,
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
        this.store.dispatch(findArchivedWithdrawalAmendmentsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit:limit,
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
