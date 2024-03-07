import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectMonthlyClosingPooledCountTask,
    selectMonthlyClosingPooledTaskResult
} from '../../store/monthly-closing.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {MonthlyClosingTaskSummaryResult} from "@app/shared/models/monthly-closing.model";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";
import {
    countAssignedMonthlyClosingAction,
    countPooledMonthlyClosingAction,
    findPooledMonthlyClosingsAction
} from "@app/accounting/monthly-closings/store/monthly-closing.action";
import {LIMIT} from "@app/app.constants";
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-monthly-closing-pooled-task-page',
    templateUrl: './monthly-closing-pooled-task.page.html',
})
export class MonthlyClosingPooledTaskPage implements OnInit, OnDestroy {

    title = 'Monthly Closing';
    monthlyClosingPooledTaskResult$!: Observable<MonthlyClosingTaskSummaryResult>;
    monthlyClosingPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No MonthlyClosing Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No MonthlyClosing', style: {class: 'col-0-25'}},
        {field: 'createdDate', header: 'Tkh Permohonan', style: {class: 'col-0-25'}},
        {field: 'departmentCode', header: 'Jabatan', style: {class: 'col-0-25'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.monthlyClosingPooledTaskResult$ = this.store.pipe(select(selectMonthlyClosingPooledTaskResult));
        this.monthlyClosingPooledCountTask$ = this.store.pipe(select(selectMonthlyClosingPooledCountTask));
        this.store.dispatch(findPooledMonthlyClosingsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledMonthlyClosingAction());
    }

    createTask() {
        this.router.navigate(['MonthlyClosing/MonthlyClosing-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['MonthlyClosing/MonthlyClosing-tasks/pooled', taskId]);
    }


    claimTask(taskId: string) {
        this.accountingService.claimMonthlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedMonthlyClosingAction());
                this.store.dispatch(countPooledMonthlyClosingAction());
            });
    }

    completeTask(taskId: string) {
        this.accountingService.completeMonthlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledMonthlyClosingAction());
                this.store.dispatch(countPooledMonthlyClosingAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledMonthlyClosingsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledMonthlyClosingsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

