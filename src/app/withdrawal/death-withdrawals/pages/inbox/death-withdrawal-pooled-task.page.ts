import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DeathWithdrawalTaskSummaryResult} from "@app/shared/models/death-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {selectDeathWithdrawalPooledTaskResult} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";
import {
    claimDeathWithdrawalTaskAction,
    completeDeathWithdrawalTaskAction,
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
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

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
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimDeathWithdrawalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeDeathWithdrawalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDeathWithdrawalsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

