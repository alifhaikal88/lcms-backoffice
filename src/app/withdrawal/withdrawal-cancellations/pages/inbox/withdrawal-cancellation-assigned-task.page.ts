import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectWithdrawalCancellationAssignedCountTask,
    selectWithdrawalCancellationAssignedTaskResult,
} from '../../store/withdrawal-cancellation.selector';
import {LIMIT} from '@app/app.constants';
import {WithdrawalCancellationTaskSummaryResult} from '@app/shared/models/withdrawal-cancellation.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedWithdrawalCancellationAction,
    countPooledWithdrawalCancellationAction,
    findAssignedWithdrawalCancellationsAction
} from '../../store/withdrawal-cancellation.action';

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-cancellation-assigned-task-page',
    templateUrl: './withdrawal-cancellation-assigned-task.page.html',
})
export class WithdrawalCancellationAssignedTaskPage implements OnInit, OnDestroy {
    withdrawalCancellationAssignedTaskResult$!: Observable<WithdrawalCancellationTaskSummaryResult>;
    withdrawalCancellationAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.withdrawalCancellationAssignedTaskResult$ = this.store.pipe(select(selectWithdrawalCancellationAssignedTaskResult));
        this.withdrawalCancellationAssignedCountTask$ = this.store.pipe(select(selectWithdrawalCancellationAssignedCountTask));
        this.store.dispatch(findAssignedWithdrawalCancellationsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedWithdrawalCancellationAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/withdrawal-cancellations/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/withdrawal-cancellations/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeWithdrawalCancellationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedWithdrawalCancellationAction());
                this.store.dispatch(countPooledWithdrawalCancellationAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedWithdrawalCancellationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedWithdrawalCancellationsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

