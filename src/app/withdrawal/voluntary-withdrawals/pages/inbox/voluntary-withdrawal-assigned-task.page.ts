import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {VoluntaryWithdrawalTaskSummaryResult} from '@app/shared/models/voluntary-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedVoluntaryWithdrawalAction,
    countPooledVoluntaryWithdrawalAction,
    findAssignedVoluntaryWithdrawalsAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {
    selectVoluntaryWithdrawalAssignedCountTask,
    selectVoluntaryWithdrawalAssignedTaskResult
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-assigned-task-page',
    templateUrl: './voluntary-withdrawal-assigned-task.page.html',
})
export class VoluntaryWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    voluntaryWithdrawalAssignedTaskResult$!: Observable<VoluntaryWithdrawalTaskSummaryResult>;
    voluntaryWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.voluntaryWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectVoluntaryWithdrawalAssignedTaskResult));
        this.voluntaryWithdrawalAssignedCountTask$ = this.store.pipe(select(selectVoluntaryWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedVoluntaryWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedVoluntaryWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/voluntary-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/voluntary-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeVoluntaryWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedVoluntaryWithdrawalAction());
                this.store.dispatch(countPooledVoluntaryWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedVoluntaryWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedVoluntaryWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

