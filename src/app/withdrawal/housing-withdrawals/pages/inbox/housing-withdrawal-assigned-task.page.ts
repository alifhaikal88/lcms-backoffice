import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {HousingWithdrawalTaskSummaryResult} from '@app/shared/models/housing-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedHousingWithdrawalAction,
    countPooledHousingWithdrawalAction,
    findAssignedHousingWithdrawalsAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {
    selectHousingWithdrawalAssignedCountTask,
    selectHousingWithdrawalAssignedTaskResult
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-assigned-task-page',
    templateUrl: './housing-withdrawal-assigned-task.page.html',
})
export class HousingWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    housingWithdrawalAssignedTaskResult$!: Observable<HousingWithdrawalTaskSummaryResult>;
    housingWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.housingWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectHousingWithdrawalAssignedTaskResult));
        this.housingWithdrawalAssignedCountTask$ = this.store.pipe(select(selectHousingWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedHousingWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedHousingWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/housing-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/housing-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeHousingWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedHousingWithdrawalAction());
                this.store.dispatch(countPooledHousingWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedHousingWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedHousingWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

