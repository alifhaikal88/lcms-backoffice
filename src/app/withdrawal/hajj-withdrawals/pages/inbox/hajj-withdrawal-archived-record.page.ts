import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {HajjWithdrawalRecordSummaryResult} from "@app/shared/models/hajj-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {HajjWithdrawalState} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state";
import {selectHajjWithdrawalRecordResult} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {
    findArchivedHajjWithdrawalsAction,
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-archived-record-page',
    templateUrl: './hajj-withdrawal-archived-record.page.html',
})
export class HajjWithdrawalArchivedRecordPage implements OnInit, OnDestroy {
    hajjWithdrawalRecordResult$!: Observable<HajjWithdrawalRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;
    searchFilter: string = '';
    dateRange: Date[] = []; // Holds start and end date


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<HajjWithdrawalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [FlowState.COMPLETED],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.hajjWithdrawalRecordResult$ = this.store.pipe(select(selectHajjWithdrawalRecordResult));
        this.hajjWithdrawalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/withdrawal/hajj-withdrawals/records', evt.data.uuid]);
    }

    search() {
        this.store.dispatch(findArchivedHajjWithdrawalsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            page: 1,
        }));
    }

    reset() {
        this.searchForm.reset({
            filter: '',
            flowState: FlowState.COMPLETED,
            fromDate: new Date(new Date().getFullYear(), 0),
            toDate: new Date()
        });
        this.focusOnInput();
        // this.hasSearch = false;
        this.search();
    }

    focusOnInput() {
    }

    loadArchivedRecords($event: any) {
        // if (this.hasSearch) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findArchivedHajjWithdrawalsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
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
