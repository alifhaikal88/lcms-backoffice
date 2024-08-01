import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {VoluntaryWithdrawalRecordSummaryResult} from "@app/shared/models/voluntary-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {VoluntaryWithdrawalState} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.state";
import {
    selectVoluntaryWithdrawalRecordResult
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {
    findArchivedVoluntaryWithdrawalsAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-archived-record-page',
    templateUrl: './voluntary-withdrawal-archived-record.page.html',
})
export class VoluntaryWithdrawalArchivedRecordPage implements OnInit, OnDestroy {
    voluntaryWithdrawalRecordResult$!: Observable<VoluntaryWithdrawalRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;
    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date
    statusOptions: SelectItem[]; // Dropdown options for status
    selectedStatus: any; // Selected status


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<VoluntaryWithdrawalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.voluntaryWithdrawalRecordResult$ = this.store.pipe(select(selectVoluntaryWithdrawalRecordResult));
        this.voluntaryWithdrawalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/withdrawal/voluntary-withdrawals/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedVoluntaryWithdrawalsAction({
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
        this.store.dispatch(findArchivedVoluntaryWithdrawalsAction({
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
