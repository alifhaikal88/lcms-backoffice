import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {ProgramWithdrawalTaskSummaryResult} from '@app/shared/models/program-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countProgramWithdrawalTaskAction,
    findAssignedProgramWithdrawalsAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {
    selectProgramWithdrawalAssignedTaskResult
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-assigned-task-page',
    templateUrl: './program-withdrawal-assigned-task.page.html',
})
export class ProgramWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    programWithdrawalAssignedTaskResult$!: Observable<ProgramWithdrawalTaskSummaryResult>;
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
        this.programWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectProgramWithdrawalAssignedTaskResult));
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
        // this.store.dispatch(countAssignedProgramWithdrawalAction());
    }

    viewTask(taskId: string) {
        this.router.navigate(['/withdrawal/program-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeProgramWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countProgramWithdrawalTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedProgramWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

