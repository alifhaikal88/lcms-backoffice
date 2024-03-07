import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectYearlyClosingPooledCountTask,
    selectYearlyClosingPooledTaskResult
} from '../../store/yearly-closing.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {YearlyClosingTaskSummaryResult} from "@app/shared/models/yearly-closing.model";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";
import {
    countAssignedYearlyClosingAction,
    countPooledYearlyClosingAction,
    findPooledYearlyClosingsAction
} from "@app/accounting/yearly-closings/store/yearly-closing.action";
import {LIMIT} from "@app/app.constants";
import {
    countAssignedMonthlyClosingAction,
    countPooledMonthlyClosingAction
} from "@app/accounting/monthly-closings/store/monthly-closing.action";

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-pooled-task-page',
    templateUrl: './yearly-closing-pooled-task.page.html',
})
export class YearlyClosingPooledTaskPage implements OnInit, OnDestroy {

    title = 'Yearly Closing';
    yearlyClosingPooledTaskResult$!: Observable<YearlyClosingTaskSummaryResult>;
    yearlyClosingPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No YearlyClosing Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No YearlyClosing', style: {class: 'col-0-25'}},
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
        this.yearlyClosingPooledTaskResult$ = this.store.pipe(select(selectYearlyClosingPooledTaskResult));
        this.yearlyClosingPooledCountTask$ = this.store.pipe(select(selectYearlyClosingPooledCountTask));
        this.store.dispatch(findPooledYearlyClosingsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledYearlyClosingAction());
    }

    createTask() {
        this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/yearly-closings/inbox/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.accountingService.claimYearlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedYearlyClosingAction());
                this.store.dispatch(countPooledYearlyClosingAction());
            });
    }

    completeTask(taskId: string) {
        this.accountingService.completeYearlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledYearlyClosingAction());
                this.store.dispatch(countPooledYearlyClosingAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledYearlyClosingsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledYearlyClosingsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

