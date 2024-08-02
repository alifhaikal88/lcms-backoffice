import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {Router} from '@angular/router';
import {EducationWithdrawalRecordSummaryResult} from "@app/shared/models/education-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {LIMIT} from "@app/app.constants";
import {EducationWithdrawalState} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.state";
import {
    selectEducationWithdrawalRecordResult
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";
import {
    findArchivedEducationWithdrawalsAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-archived-record-page',
    templateUrl: './education-withdrawal-archived-record.page.html',
})
export class EducationWithdrawalArchivedRecordPage implements OnInit, OnDestroy {
    educationWithdrawalRecordResult$!: Observable<EducationWithdrawalRecordSummaryResult>;
    searchForm: FormGroup;
    totalRecords = 0;
    searchFilter: string = '';
    dateRange: Date[] = [];
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;


    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<EducationWithdrawalState>,
                public router: Router) {
        this.searchForm = this.fb.group({
            filter: [''],
            flowState: [FlowState.COMPLETED],
            fromDate: [new Date(new Date().getFullYear(), 0)],
            toDate: [new Date()],
        });
    }

    ngOnInit() {
        this.educationWithdrawalRecordResult$ = this.store.pipe(select(selectEducationWithdrawalRecordResult));
        this.educationWithdrawalRecordResult$.pipe(untilDestroyed(this)).subscribe(result => this.totalRecords = result.totalSize);
    }

    ngAfterViewInit() {
        this.focusOnInput();
    }

    viewRecord(evt: any) {
        this.router.navigate(['/withdrawal/education-withdrawals/records', evt.data.uuid]);
    }

    search() {
        this.store.dispatch(findArchivedEducationWithdrawalsAction({
            filter: this.searchForm.controls['filter'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            flowState: this.searchForm.controls['flowState'].value,
            limit: this.limit,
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
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findArchivedEducationWithdrawalsAction({
            filter: this.searchForm.controls['filter'].value,
            flowState: this.searchForm.controls['flowState'].value,
            fromDate: this.searchForm.controls['fromDate'].value,
            toDate: this.searchForm.controls['toDate'].value,
            limit: this.limit,
            page: page,
        }));
    }

    // onGlobalFilter(event: Event) {
    //     var filter = (event.target as HTMLInputElement).value;
    // }

    ngOnDestroy() {
    }
}
