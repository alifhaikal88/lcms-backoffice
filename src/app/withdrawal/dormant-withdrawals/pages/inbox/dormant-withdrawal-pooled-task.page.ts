import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DormantWithdrawalTaskSummaryResult} from "@app/shared/models/dormant-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectDormantWithdrawalPooledTaskResult
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {
    claimDormantWithdrawalTaskAction,
    completeDormantWithdrawalTaskAction,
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
        this.dormantWithdrawalPooledTaskResult$ = this.store.pipe(select(selectDormantWithdrawalPooledTaskResult));
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimDormantWithdrawalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeDormantWithdrawalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDormantWithdrawalsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

