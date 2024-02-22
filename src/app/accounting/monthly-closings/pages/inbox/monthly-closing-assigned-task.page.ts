import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectMonthlyClosingAssignedCountTask,
    selectMonthlyClosingAssignedTaskResult,
} from '../../store/monthly-closing.selector';
import {LIMIT} from '@app/app.constants';
import {MonthlyClosingTaskSummaryResult} from '@app/shared/models/monthly-closing.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    countAssignedMonthlyClosingAction,
    countPooledMonthlyClosingAction,
    findAssignedMonthlyClosingsAction
} from '../../store/monthly-closing.action';

@UntilDestroy()
@Component({
    selector: 'lcms-monthly-closing-assigned-task-page',
    templateUrl: './monthly-closing-assigned-task.page.html',
})
export class MonthlyClosingAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Journal Request';
    monthlyClosingAssignedTaskResult$!: Observable<MonthlyClosingTaskSummaryResult>;
    monthlyClosingAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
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
        this.monthlyClosingAssignedTaskResult$ = this.store.pipe(select(selectMonthlyClosingAssignedTaskResult));
        this.monthlyClosingAssignedCountTask$ = this.store.pipe(select(selectMonthlyClosingAssignedCountTask));
        this.store.dispatch(findAssignedMonthlyClosingsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedMonthlyClosingAction());
    }

    createTask() {
        this.router.navigate(['accounting/monthly-closings/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/monthly-closings/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.accountingService.completeMonthlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedMonthlyClosingAction());
                this.store.dispatch(countPooledMonthlyClosingAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedMonthlyClosingsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedMonthlyClosingsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

