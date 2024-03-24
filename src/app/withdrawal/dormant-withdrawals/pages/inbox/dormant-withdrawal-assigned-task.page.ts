import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {DormantWithdrawalTaskSummaryResult} from '@app/shared/models/dormant-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedDormantWithdrawalAction,
    countPooledDormantWithdrawalAction,
    findAssignedDormantWithdrawalsAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {
    selectDormantWithdrawalAssignedCountTask,
    selectDormantWithdrawalAssignedTaskResult
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-withdrawal-assigned-task-page',
    templateUrl: './dormant-withdrawal-assigned-task.page.html',
})
export class DormantWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    dormantWithdrawalAssignedTaskResult$!: Observable<DormantWithdrawalTaskSummaryResult>;
    dormantWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.dormantWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectDormantWithdrawalAssignedTaskResult));
        this.dormantWithdrawalAssignedCountTask$ = this.store.pipe(select(selectDormantWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedDormantWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/dormant-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/dormant-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeDormantWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedDormantWithdrawalAction());
                this.store.dispatch(countPooledDormantWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

