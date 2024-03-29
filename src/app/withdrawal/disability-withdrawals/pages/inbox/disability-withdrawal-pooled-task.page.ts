import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {DisabilityWithdrawalTaskSummaryResult} from "@app/shared/models/disability-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectDisabilityWithdrawalPooledCountTask,
    selectDisabilityWithdrawalPooledTaskResult
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";
import {
    countAssignedDisabilityWithdrawalAction,
    countPooledDisabilityWithdrawalAction,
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
    disabilityWithdrawalPooledCountTask$!: Observable<number>;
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
        this.disabilityWithdrawalPooledCountTask$ = this.store.pipe(select(selectDisabilityWithdrawalPooledCountTask));
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledDisabilityWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimDisabilityWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDisabilityWithdrawalAction());
                this.store.dispatch(countPooledDisabilityWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeDisabilityWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDisabilityWithdrawalAction());
                this.store.dispatch(countPooledDisabilityWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDisabilityWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

