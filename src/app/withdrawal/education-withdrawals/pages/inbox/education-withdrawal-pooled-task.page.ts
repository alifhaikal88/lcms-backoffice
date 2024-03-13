import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {EducationWithdrawalTaskSummaryResult} from "@app/shared/models/education-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectEducationWithdrawalPooledCountTask,
    selectEducationWithdrawalPooledTaskResult
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";
import {
    countAssignedEducationWithdrawalAction,
    countPooledEducationWithdrawalAction,
    findPooledEducationWithdrawalsAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-pooled-task-page',
    templateUrl: './education-withdrawal-pooled-task.page.html',
})
export class EducationWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    educationWithdrawalPooledTaskResult$!: Observable<EducationWithdrawalTaskSummaryResult>;
    educationWithdrawalPooledCountTask$!: Observable<number>;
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
        this.educationWithdrawalPooledTaskResult$ = this.store.pipe(select(selectEducationWithdrawalPooledTaskResult));
        this.educationWithdrawalPooledCountTask$ = this.store.pipe(select(selectEducationWithdrawalPooledCountTask));
        this.store.dispatch(findPooledEducationWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledEducationWithdrawalAction());
    }

    claimTask(taskId: string) {
        this.withdrawalService.claimEducationWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedEducationWithdrawalAction());
                this.store.dispatch(countPooledEducationWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeEducationWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedEducationWithdrawalAction());
                this.store.dispatch(countPooledEducationWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledEducationWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledEducationWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

