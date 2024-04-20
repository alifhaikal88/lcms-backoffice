import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectWithdrawalCancellationPooledCountTask,
    selectWithdrawalCancellationPooledTaskResult
} from '../../store/withdrawal-cancellation.selector';
import {LIMIT} from '@app/app.constants';
import {WithdrawalCancellationTaskSummaryResult} from '@app/shared/models/withdrawal-cancellation.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    claimWithdrawalCancellationTaskAction, completeWithdrawalCancellationTaskAction,
    countPooledWithdrawalCancellationAction,
    findPooledWithdrawalCancellationsAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {WithdrawalService} from "@app/services/withdrawal.service";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-cancellation-pooled-task-page',
    templateUrl: './withdrawal-cancellation-pooled-task.page.html',
})
export class WithdrawalCancellationPooledTaskPage implements OnInit, OnDestroy {
    withdrawalCancellationPooledTaskResult$!: Observable<WithdrawalCancellationTaskSummaryResult>;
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
        this.withdrawalCancellationPooledTaskResult$ = this.store.pipe(select(selectWithdrawalCancellationPooledTaskResult));
        this.store.dispatch(findPooledWithdrawalCancellationsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledWithdrawalCancellationAction());
    }

    createTask() {
        this.router.navigate(['WithdrawalCancellation/WithdrawalCancellation-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['WithdrawalCancellation/WithdrawalCancellation-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimWithdrawalCancellationTaskAction({taskId: taskId}))
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeWithdrawalCancellationTaskAction({taskId: taskId}))
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledWithdrawalCancellationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledWithdrawalCancellationsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

