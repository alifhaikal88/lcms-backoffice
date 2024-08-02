import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {DormantWithdrawalTaskSummaryResult} from '@app/shared/models/dormant-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    completeDormantWithdrawalTaskAction,
    findAssignedDormantWithdrawalsAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {
    selectDormantWithdrawalAssignedTaskResult
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-withdrawal-assigned-task-page',
    templateUrl: './dormant-withdrawal-assigned-task.page.html',
})
export class DormantWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    dormantWithdrawalAssignedTaskResult$!: Observable<DormantWithdrawalTaskSummaryResult>;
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
        this.dormantWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectDormantWithdrawalAssignedTaskResult));
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/withdrawal/dormant-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeDormantWithdrawalTaskAction({taskId: taskId}));
    }

    loadTasks() {
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedDormantWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

