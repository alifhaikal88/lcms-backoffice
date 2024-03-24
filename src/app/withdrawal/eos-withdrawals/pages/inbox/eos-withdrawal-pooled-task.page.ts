import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {EosWithdrawalTaskSummaryResult} from "@app/shared/models/eos-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectEosWithdrawalPooledCountTask,
    selectEosWithdrawalPooledTaskResult
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {
    countAssignedEosWithdrawalAction,
    countPooledEosWithdrawalAction,
    findPooledEosWithdrawalsAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-pooled-task-page',
    templateUrl: './eos-withdrawal-pooled-task.page.html',
})
export class EosWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    eosWithdrawalPooledTaskResult$!: Observable<EosWithdrawalTaskSummaryResult>;
    eosWithdrawalPooledCountTask$!: Observable<number>;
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
        this.eosWithdrawalPooledTaskResult$ = this.store.pipe(select(selectEosWithdrawalPooledTaskResult));
        this.eosWithdrawalPooledCountTask$ = this.store.pipe(select(selectEosWithdrawalPooledCountTask));
        this.store.dispatch(findPooledEosWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledEosWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimEosWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedEosWithdrawalAction());
                this.store.dispatch(countPooledEosWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeEosWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedEosWithdrawalAction());
                this.store.dispatch(countPooledEosWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledEosWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledEosWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

