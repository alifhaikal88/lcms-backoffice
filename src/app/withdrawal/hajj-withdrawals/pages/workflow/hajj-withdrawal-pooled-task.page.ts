import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectHajjWithdrawalPooledCountTask,
    selectHajjWithdrawalPooledTaskResult
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {LIMIT} from '@app/app.constants';
import {HajjWithdrawalTaskSummaryResult} from '@app/shared/models/hajj-withdrawal.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    countPooledHajjWithdrawalAction,
    findPooledHajjWithdrawalsAction
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {WithdrawalService} from "@app/services/withdrawal.service";

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-pooled-task-page',
    templateUrl: './hajj-withdrawal-pooled-task.page.html',
})
export class HajjWithdrawalPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Withdrawal';
    hajjWithdrawalPooledTaskResult$!: Observable<HajjWithdrawalTaskSummaryResult>;
    hajjWithdrawalPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No HajjWithdrawal Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No HajjWithdrawal', style: {class: 'col-0-25'}},
        {field: 'createdDate', header: 'Tkh Permohonan', style: {class: 'col-0-25'}},
        {field: 'departmentCode', header: 'Jabatan', style: {class: 'col-0-25'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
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
        this.hajjWithdrawalPooledTaskResult$ = this.store.pipe(select(selectHajjWithdrawalPooledTaskResult));
        this.hajjWithdrawalPooledCountTask$ = this.store.pipe(select(selectHajjWithdrawalPooledCountTask));
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledHajjWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['HajjWithdrawal/HajjWithdrawal-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['HajjWithdrawal/HajjWithdrawal-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeHajjWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledHajjWithdrawalAction());
                this.store.dispatch(countPooledHajjWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledHajjWithdrawalsAction({filter: this.keyword, page}));
    }

    ngOnDestroy() {
    }
}

