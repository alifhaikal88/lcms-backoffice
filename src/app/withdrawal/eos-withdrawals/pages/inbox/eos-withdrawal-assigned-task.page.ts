import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {EosWithdrawalTaskSummaryResult} from '@app/shared/models/eos-withdrawal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from '@app/services/withdrawal.service';
import {
    completeEosWithdrawalTaskAction,
    findAssignedEosWithdrawalsAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";
import {selectEosWithdrawalAssignedTaskResult} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-eos-withdrawal-assigned-task-page',
    templateUrl: './eos-withdrawal-assigned-task.page.html',
})
export class EosWithdrawalAssignedTaskPage implements OnInit, OnDestroy {
    eosWithdrawalAssignedTaskResult$!: Observable<EosWithdrawalTaskSummaryResult>;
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
        this.eosWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectEosWithdrawalAssignedTaskResult));
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
        // this.store.dispatch(countAssignedEosWithdrawalAction());
    }

    viewTask(taskId: string) {
        this.router.navigate(['/withdrawal/eos-withdrawals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeEosWithdrawalTaskAction({taskId: taskId}));
    }

    loadTasks() {
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedEosWithdrawalsAction({filter: '', limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

