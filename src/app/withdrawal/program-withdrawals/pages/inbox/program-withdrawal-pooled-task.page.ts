import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ProgramWithdrawalTaskSummaryResult} from "@app/shared/models/program-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectProgramWithdrawalPooledTaskResult
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";
import {
    claimProgramWithdrawalTaskAction,
    completeProgramWithdrawalTaskAction,
    findPooledProgramWithdrawalsAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-pooled-task-page',
    templateUrl: './program-withdrawal-pooled-task.page.html',
})
export class ProgramWithdrawalPooledTaskPage implements OnInit, OnDestroy {
    programWithdrawalPooledTaskResult$!: Observable<ProgramWithdrawalTaskSummaryResult>;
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
        this.programWithdrawalPooledTaskResult$ = this.store.pipe(select(selectProgramWithdrawalPooledTaskResult));
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimProgramWithdrawalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeProgramWithdrawalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

