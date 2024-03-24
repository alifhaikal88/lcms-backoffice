import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DormantWithdrawalTaskSummaryResult} from "@app/shared/models/dormant-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectDormantWithdrawalPooledCountTask,
    selectDormantWithdrawalPooledTaskResult
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {
    countAssignedDormantWithdrawalAction,
    countPooledDormantWithdrawalAction,
    findPooledDormantWithdrawalsAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-withdrawal-pooled-task-page',
    templateUrl: './dormant-withdrawal-pooled-task.page.html',
})
export class DormantWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    dormantWithdrawalPooledTaskResult$!: Observable<DormantWithdrawalTaskSummaryResult>;
    dormantWithdrawalPooledCountTask$!: Observable<number>;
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
        this.dormantWithdrawalPooledTaskResult$ = this.store.pipe(select(selectDormantWithdrawalPooledTaskResult));
        this.dormantWithdrawalPooledCountTask$ = this.store.pipe(select(selectDormantWithdrawalPooledCountTask));
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledDormantWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimDormantWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDormantWithdrawalAction());
                this.store.dispatch(countPooledDormantWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeDormantWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDormantWithdrawalAction());
                this.store.dispatch(countPooledDormantWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

