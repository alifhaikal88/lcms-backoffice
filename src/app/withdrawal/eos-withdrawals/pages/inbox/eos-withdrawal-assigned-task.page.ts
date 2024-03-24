import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {EosWithdrawalTaskSummaryResult} from '@app/shared/models/eos-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    countAssignedEosWithdrawalAction,
    countPooledEosWithdrawalAction,
    findAssignedEosWithdrawalsAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {
    selectEosWithdrawalAssignedCountTask,
    selectEosWithdrawalAssignedTaskResult
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-assigned-task-page',
    templateUrl: './eos-withdrawal-assigned-task.page.html',
})
export class EosWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    eosWithdrawalAssignedTaskResult$!: Observable<EosWithdrawalTaskSummaryResult>;
    eosWithdrawalAssignedCountTask$!: Observable<number>;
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
        this.eosWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectEosWithdrawalAssignedTaskResult));
        this.eosWithdrawalAssignedCountTask$ = this.store.pipe(select(selectEosWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedEosWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/eos-withdrawals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/eos-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeEosWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedEosWithdrawalAction());
                this.store.dispatch(countPooledEosWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

