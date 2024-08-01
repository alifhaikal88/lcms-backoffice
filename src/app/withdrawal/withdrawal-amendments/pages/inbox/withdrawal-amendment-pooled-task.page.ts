import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {selectWithdrawalAmendmentPooledTaskResult} from '../../store/withdrawal-amendment.selector';
import {LIMIT} from '@app/app.constants';
import {WithdrawalAmendmentTaskSummaryResult} from '@app/shared/models/withdrawal-amendment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    claimWithdrawalAmendmentTaskAction,
    completeWithdrawalAmendmentTaskAction,
    findPooledWithdrawalAmendmentsAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {WithdrawalService} from "@app/services/withdrawal.service";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-amendment-pooled-task-page',
    templateUrl: './withdrawal-amendment-pooled-task.page.html',
})
export class WithdrawalAmendmentPooledTaskPage implements OnInit, OnDestroy {
    withdrawalAmendmentPooledTaskResult$!: Observable<WithdrawalAmendmentTaskSummaryResult>;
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
        this.withdrawalAmendmentPooledTaskResult$ = this.store.pipe(select(selectWithdrawalAmendmentPooledTaskResult));
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: '', limit: 100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['WithdrawalAmendment/WithdrawalAmendment-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimWithdrawalAmendmentTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeWithdrawalAmendmentTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledWithdrawalAmendmentsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

