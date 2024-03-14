import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {HousingWithdrawalTaskSummaryResult} from "@app/shared/models/housing-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectHousingWithdrawalPooledCountTask,
    selectHousingWithdrawalPooledTaskResult
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {
    countAssignedHousingWithdrawalAction,
    countPooledHousingWithdrawalAction,
    findPooledHousingWithdrawalsAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-pooled-task-page',
    templateUrl: './housing-withdrawal-pooled-task.page.html',
})
export class HousingWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    housingWithdrawalPooledTaskResult$!: Observable<HousingWithdrawalTaskSummaryResult>;
    housingWithdrawalPooledCountTask$!: Observable<number>;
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
        this.housingWithdrawalPooledTaskResult$ = this.store.pipe(select(selectHousingWithdrawalPooledTaskResult));
        this.housingWithdrawalPooledCountTask$ = this.store.pipe(select(selectHousingWithdrawalPooledCountTask));
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledHousingWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimHousingWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedHousingWithdrawalAction());
                this.store.dispatch(countPooledHousingWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeHousingWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedHousingWithdrawalAction());
                this.store.dispatch(countPooledHousingWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

