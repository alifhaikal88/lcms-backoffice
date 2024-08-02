import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService, SelectItem} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {HousingWithdrawalRecordSummaryResult} from "@app/shared/models/housing-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {HousingWithdrawalState} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.state";
import {
    selectHousingWithdrawalRecordResult
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {
    findArchivedHousingWithdrawalsAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-archived-record-page',
    templateUrl: './housing-withdrawal-archived-record.page.html',
})
export class HousingWithdrawalArchivedRecordPage implements OnInit, OnDestroy {
    housingWithdrawalRecordResult$!: Observable<HousingWithdrawalRecordSummaryResult>;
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
                public store: Store<HousingWithdrawalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [FlowState.COMPLETED],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.housingWithdrawalRecordResult$ = this.store.pipe(select(selectHousingWithdrawalRecordResult));
        this.housingWithdrawalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }
    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt:any) {
        this.router.navigate(['/withdrawal/housing-withdrawals/records', evt.data.uuid]);
    }

    search() {
        this.store.dispatch(findArchivedHousingWithdrawalsAction({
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
        this.store.dispatch(findArchivedHousingWithdrawalsAction({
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
