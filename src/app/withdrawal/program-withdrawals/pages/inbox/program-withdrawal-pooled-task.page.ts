import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ProgramWithdrawalTaskSummaryResult} from "@app/shared/models/program-withdrawal.model";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    selectProgramWithdrawalPooledCountTask,
    selectProgramWithdrawalPooledTaskResult
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";
import {
    countPooledProgramWithdrawalAction,
    findPooledProgramWithdrawalsAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-pooled-task-page',
    templateUrl: './program-withdrawal-pooled-task.page.html',
})
export class ProgramWithdrawalPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contribution Verification';
    programWithdrawalPooledTaskResult$!: Observable<ProgramWithdrawalTaskSummaryResult>;
    programWithdrawalPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No ProgramWithdrawal Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No ProgramWithdrawal', style: {class: 'col-0-25'}},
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
        this.programWithdrawalPooledTaskResult$ = this.store.pipe(select(selectProgramWithdrawalPooledTaskResult));
        this.programWithdrawalPooledCountTask$ = this.store.pipe(select(selectProgramWithdrawalPooledCountTask));
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledProgramWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['ProgramWithdrawal/ProgramWithdrawal-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ProgramWithdrawal/ProgramWithdrawal-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.withdrawalService.completeProgramWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledProgramWithdrawalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

