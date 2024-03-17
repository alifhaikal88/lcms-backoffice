import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectWithdrawalAmendmentAssignedCountTask,
    selectWithdrawalAmendmentAssignedTaskResult,
} from '../../store/withdrawal-amendment.selector';
import {LIMIT} from '@app/app.constants';
import {WithdrawalAmendmentTaskSummaryResult} from '@app/shared/models/withdrawal-amendment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedWithdrawalAmendmentAction,
    countPooledWithdrawalAmendmentAction,
    findAssignedWithdrawalAmendmentsAction
} from '../../store/withdrawal-amendment.action';

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-assigned-task-page',
    templateUrl: './withdrawal-amendment-assigned-task.page.html',
})
export class WithdrawalAmendmentAssignedTaskPage implements OnInit, OnDestroy {
    withdrawalAmendmentAssignedTaskResult$!: Observable<WithdrawalAmendmentTaskSummaryResult>;
    withdrawalAmendmentAssignedCountTask$!: Observable<number>;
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
        this.withdrawalAmendmentAssignedTaskResult$ = this.store.pipe(select(selectWithdrawalAmendmentAssignedTaskResult));
        this.withdrawalAmendmentAssignedCountTask$ = this.store.pipe(select(selectWithdrawalAmendmentAssignedCountTask));
        this.store.dispatch(findAssignedWithdrawalAmendmentsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedWithdrawalAmendmentAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/withdrawal-amendments/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/withdrawal-amendments/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeWithdrawalAmendmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedWithdrawalAmendmentAction());
                this.store.dispatch(countPooledWithdrawalAmendmentAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedWithdrawalAmendmentsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedWithdrawalAmendmentsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

