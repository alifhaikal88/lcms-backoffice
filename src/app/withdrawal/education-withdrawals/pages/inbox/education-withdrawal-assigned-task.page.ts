import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {EducationWithdrawalTaskSummaryResult} from '@app/shared/models/education-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    completeEducationWithdrawalTaskAction,
    findAssignedEducationWithdrawalsAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {
    selectEducationWithdrawalAssignedTaskResult
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-assigned-task-page',
    templateUrl: './education-withdrawal-assigned-task.page.html',
})
export class EducationWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    educationWithdrawalAssignedTaskResult$!: Observable<EducationWithdrawalTaskSummaryResult>;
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
        this.educationWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectEducationWithdrawalAssignedTaskResult));
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/withdrawal/education-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeEducationWithdrawalTaskAction({taskId:taskId}))
    }

    loadTasks() {
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedEducationWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

