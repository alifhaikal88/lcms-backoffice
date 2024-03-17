import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectWithdrawalAmendmentPooledCountTask,
    selectWithdrawalAmendmentPooledTaskResult
} from '../../store/withdrawal-amendment.selector';
import {LIMIT} from '@app/app.constants';
import {WithdrawalAmendmentTaskSummaryResult} from '@app/shared/models/withdrawal-amendment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countPooledWithdrawalAmendmentAction,
    findPooledWithdrawalAmendmentsAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-pooled-task-page',
    templateUrl: './withdrawal-amendment-pooled-task.page.html',
})
export class WithdrawalAmendmentPooledTaskPage implements OnInit, OnDestroy {
    withdrawalAmendmentPooledTaskResult$!: Observable<WithdrawalAmendmentTaskSummaryResult>;
    withdrawalAmendmentPooledCountTask$!: Observable<number>;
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
        this.withdrawalAmendmentPooledTaskResult$ = this.store.pipe(select(selectWithdrawalAmendmentPooledTaskResult));
        this.withdrawalAmendmentPooledCountTask$ = this.store.pipe(select(selectWithdrawalAmendmentPooledCountTask));
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledWithdrawalAmendmentAction());
    }

    createTask() {
        this.router.navigate(['WithdrawalAmendment/WithdrawalAmendment-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['WithdrawalAmendment/WithdrawalAmendment-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimWithdrawalAmendmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeWithdrawalAmendmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledWithdrawalAmendmentAction());
                this.store.dispatch(countPooledWithdrawalAmendmentAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

