import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {VoluntaryWithdrawalTaskSummaryResult} from "@app/shared/models/voluntary-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectVoluntaryWithdrawalPooledTaskResult
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {
    claimVoluntaryWithdrawalTaskAction,
    completeVoluntaryWithdrawalTaskAction,
    findPooledVoluntaryWithdrawalsAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-pooled-task-page',
    templateUrl: './voluntary-withdrawal-pooled-task.page.html',
})
export class VoluntaryWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    voluntaryWithdrawalPooledTaskResult$!: Observable<VoluntaryWithdrawalTaskSummaryResult>;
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
        this.voluntaryWithdrawalPooledTaskResult$ = this.store.pipe(select(selectVoluntaryWithdrawalPooledTaskResult));
        this.store.dispatch(findPooledVoluntaryWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimVoluntaryWithdrawalTaskAction({taskId:taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeVoluntaryWithdrawalTaskAction({taskId:taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledVoluntaryWithdrawalsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledVoluntaryWithdrawalsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

