import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {DisabilityWithdrawalTaskSummaryResult} from '@app/shared/models/disability-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    completeDisabilityWithdrawalTaskAction,
    findAssignedDisabilityWithdrawalsAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";
import {
    selectDisabilityWithdrawalAssignedTaskResult
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-disability-withdrawal-assigned-task-page',
    templateUrl: './disability-withdrawal-assigned-task.page.html',
})
export class DisabilityWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    disabilityWithdrawalAssignedTaskResult$!: Observable<DisabilityWithdrawalTaskSummaryResult>;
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
        this.disabilityWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectDisabilityWithdrawalAssignedTaskResult));
        this.store.dispatch(findAssignedDisabilityWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/withdrawal/disability-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeDisabilityWithdrawalTaskAction({taskId:taskId}))
    }

    loadTasks() {
        this.store.dispatch(findAssignedDisabilityWithdrawalsAction({filter: '', limit: 100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedDisabilityWithdrawalsAction({filter: '', limit:limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

