import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DeathWithdrawalTaskSummaryResult} from "@app/shared/models/death-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectDeathWithdrawalPooledCountTask,
    selectDeathWithdrawalPooledTaskResult
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";
import {
    countAssignedDeathWithdrawalAction,
    countPooledDeathWithdrawalAction,
    findPooledDeathWithdrawalsAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-death-withdrawal-pooled-task-page',
    templateUrl: './death-withdrawal-pooled-task.page.html',
})
export class DeathWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    deathWithdrawalPooledTaskResult$!: Observable<DeathWithdrawalTaskSummaryResult>;
    deathWithdrawalPooledCountTask$!: Observable<number>;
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
        this.deathWithdrawalPooledTaskResult$ = this.store.pipe(select(selectDeathWithdrawalPooledTaskResult));
        this.deathWithdrawalPooledCountTask$ = this.store.pipe(select(selectDeathWithdrawalPooledCountTask));
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledDeathWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimDeathWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDeathWithdrawalAction());
                this.store.dispatch(countPooledDeathWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeDeathWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDeathWithdrawalAction());
                this.store.dispatch(countPooledDeathWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

