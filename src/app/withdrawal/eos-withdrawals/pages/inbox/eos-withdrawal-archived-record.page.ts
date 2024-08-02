import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {EosWithdrawalRecordSummaryResult} from "@app/shared/models/eos-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {EosWithdrawalState} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.state";
import {selectEosWithdrawalRecordResult} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {findArchivedEosWithdrawalsAction} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-archived-record-page',
    templateUrl: './eos-withdrawal-archived-record.page.html',
})
export class EosWithdrawalArchivedRecordPage implements OnInit, OnDestroy {
    eosWithdrawalRecordResult$!: Observable<EosWithdrawalRecordSummaryResult>;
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
                public store: Store<EosWithdrawalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [null],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.eosWithdrawalRecordResult$ = this.store.pipe(select(selectEosWithdrawalRecordResult));
        this.eosWithdrawalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/withdrawal/eos-withdrawals/records', evt.data.referenceNo]);
    }

    search() {
        this.store.dispatch(findArchivedEosWithdrawalsAction({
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
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findArchivedEosWithdrawalsAction({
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
