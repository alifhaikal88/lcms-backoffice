import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {HajjWithdrawalTaskSummaryResult} from "@app/shared/models/hajj-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {selectHajjWithdrawalPooledTaskResult} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector";
import {
    countHajjWithdrawalTaskAction,
    findPooledHajjWithdrawalsAction
} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-pooled-task-page',
    templateUrl: './hajj-withdrawal-pooled-task.page.html',
})
export class HajjWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    hajjWithdrawalPooledTaskResult$!: Observable<HajjWithdrawalTaskSummaryResult>;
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
        this.hajjWithdrawalPooledTaskResult$ = this.store.pipe(select(selectHajjWithdrawalPooledTaskResult));
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimHajjWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countHajjWithdrawalTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeHajjWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countHajjWithdrawalTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: '', limit: this.limit, page: page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

