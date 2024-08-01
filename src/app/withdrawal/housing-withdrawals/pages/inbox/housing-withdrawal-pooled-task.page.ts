import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {HousingWithdrawalTaskSummaryResult} from "@app/shared/models/housing-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectHousingWithdrawalPooledTaskResult
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {
    claimHousingWithdrawalTaskAction,
    completeHousingWithdrawalTaskAction,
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
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimHousingWithdrawalTaskAction({taskId:taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeHousingWithdrawalTaskAction({taskId:taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledHousingWithdrawalsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

