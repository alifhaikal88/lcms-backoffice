import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {ProgramWithdrawalTaskSummaryResult} from '@app/shared/models/program-withdrawal.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedProgramWithdrawalAction, countPooledProgramWithdrawalAction,
    findAssignedProgramWithdrawalsAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {
    selectProgramWithdrawalAssignedCountTask,
    selectProgramWithdrawalAssignedTaskResult
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-assigned-task-page',
    templateUrl: './program-withdrawal-assigned-task.page.html',
})
export class ProgramWithdrawalAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contribution Verification Request';
    programWithdrawalAssignedTaskResult$!: Observable<ProgramWithdrawalTaskSummaryResult>;
    programWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.programWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectProgramWithdrawalAssignedTaskResult));
        this.programWithdrawalAssignedCountTask$ = this.store.pipe(select(selectProgramWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedProgramWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/program-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/program-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeProgramWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

