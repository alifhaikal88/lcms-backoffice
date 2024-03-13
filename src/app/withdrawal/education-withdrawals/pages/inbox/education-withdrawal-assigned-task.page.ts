import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {EducationWithdrawalTaskSummaryResult} from '@app/shared/models/education-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedEducationWithdrawalAction,
    countPooledEducationWithdrawalAction,
    findAssignedEducationWithdrawalsAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {
    selectEducationWithdrawalAssignedCountTask,
    selectEducationWithdrawalAssignedTaskResult
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-assigned-task-page',
    templateUrl: './education-withdrawal-assigned-task.page.html',
})
export class EducationWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    educationWithdrawalAssignedTaskResult$!: Observable<EducationWithdrawalTaskSummaryResult>;
    educationWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.educationWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectEducationWithdrawalAssignedTaskResult));
        this.educationWithdrawalAssignedCountTask$ = this.store.pipe(select(selectEducationWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedEducationWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/education-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/education-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeEducationWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedEducationWithdrawalAction());
                this.store.dispatch(countPooledEducationWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

