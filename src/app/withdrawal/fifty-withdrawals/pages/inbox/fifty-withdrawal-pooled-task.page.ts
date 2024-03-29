import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {FiftyWithdrawalTaskSummaryResult} from "@app/shared/models/fifty-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectFiftyWithdrawalPooledCountTask,
    selectFiftyWithdrawalPooledTaskResult
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";
import {
    countAssignedFiftyWithdrawalAction,
    countPooledFiftyWithdrawalAction,
    findPooledFiftyWithdrawalsAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-fifty-withdrawal-pooled-task-page',
    templateUrl: './fifty-withdrawal-pooled-task.page.html',
})
export class FiftyWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    fiftyWithdrawalPooledTaskResult$!: Observable<FiftyWithdrawalTaskSummaryResult>;
    fiftyWithdrawalPooledCountTask$!: Observable<number>;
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
        this.fiftyWithdrawalPooledTaskResult$ = this.store.pipe(select(selectFiftyWithdrawalPooledTaskResult));
        this.fiftyWithdrawalPooledCountTask$ = this.store.pipe(select(selectFiftyWithdrawalPooledCountTask));
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledFiftyWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimFiftyWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedFiftyWithdrawalAction());
                this.store.dispatch(countPooledFiftyWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeFiftyWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedFiftyWithdrawalAction());
                this.store.dispatch(countPooledFiftyWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

