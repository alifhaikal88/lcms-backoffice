import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {DeathWithdrawalTaskSummaryResult} from '@app/shared/models/death-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedDeathWithdrawalAction,
    countPooledDeathWithdrawalAction,
    findAssignedDeathWithdrawalsAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";
import {
    selectDeathWithdrawalAssignedCountTask,
    selectDeathWithdrawalAssignedTaskResult
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-death-withdrawal-assigned-task-page',
    templateUrl: './death-withdrawal-assigned-task.page.html',
})
export class DeathWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    deathWithdrawalAssignedTaskResult$!: Observable<DeathWithdrawalTaskSummaryResult>;
    deathWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.deathWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectDeathWithdrawalAssignedTaskResult));
        this.deathWithdrawalAssignedCountTask$ = this.store.pipe(select(selectDeathWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedDeathWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedDeathWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/death-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/death-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeDeathWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedDeathWithdrawalAction());
                this.store.dispatch(countPooledDeathWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedDeathWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedDeathWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

