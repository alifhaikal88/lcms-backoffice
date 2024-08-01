import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DisabilityWithdrawalTaskSummaryResult} from "@app/shared/models/disability-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectDisabilityWithdrawalPooledTaskResult
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";
import {
    claimDisabilityWithdrawalTaskAction,
    completeDisabilityWithdrawalTaskAction,
    findPooledDisabilityWithdrawalsAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-disability-withdrawal-pooled-task-page',
    templateUrl: './disability-withdrawal-pooled-task.page.html',
})
export class DisabilityWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    disabilityWithdrawalPooledTaskResult$!: Observable<DisabilityWithdrawalTaskSummaryResult>;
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
        this.disabilityWithdrawalPooledTaskResult$ = this.store.pipe(select(selectDisabilityWithdrawalPooledTaskResult));
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimDisabilityWithdrawalTaskAction({taskId: taskId}))
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeDisabilityWithdrawalTaskAction({taskId: taskId}))
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

