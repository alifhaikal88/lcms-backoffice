import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {FiftyWithdrawalTaskSummaryResult} from '@app/shared/models/fifty-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedFiftyWithdrawalAction,
    countPooledFiftyWithdrawalAction,
    findAssignedFiftyWithdrawalsAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";
import {
    selectFiftyWithdrawalAssignedCountTask,
    selectFiftyWithdrawalAssignedTaskResult
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-fifty-withdrawal-assigned-task-page',
    templateUrl: './fifty-withdrawal-assigned-task.page.html',
})
export class FiftyWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    fiftyWithdrawalAssignedTaskResult$!: Observable<FiftyWithdrawalTaskSummaryResult>;
    fiftyWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.fiftyWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectFiftyWithdrawalAssignedTaskResult));
        this.fiftyWithdrawalAssignedCountTask$ = this.store.pipe(select(selectFiftyWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedFiftyWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedFiftyWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/fifty-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/fifty-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeFiftyWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedFiftyWithdrawalAction());
                this.store.dispatch(countPooledFiftyWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedFiftyWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedFiftyWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

