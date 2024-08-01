import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {FiftyWithdrawalTaskSummaryResult} from "@app/shared/models/fifty-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {selectFiftyWithdrawalPooledTaskResult} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";
import {
    claimFiftyWithdrawalTaskAction,
    completeFiftyWithdrawalTaskAction,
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
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimFiftyWithdrawalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeFiftyWithdrawalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledFiftyWithdrawalsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

