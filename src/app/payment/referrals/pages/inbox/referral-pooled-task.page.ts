import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectReferralPooledCountTask,
    selectReferralPooledTaskResult
} from '../../store/referral.selector';
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {UntilDestroy} from "@ngneat/until-destroy";
import {ReferralTaskSummaryResult} from "@app/shared/models/referral.model";
import {PaymentModuleState} from "@app/payment/payment.state";
import {PaymentService} from "@app/services/payment.service";
import {countPooledReferralAction, findPooledReferralsAction} from "@app/payment/referrals/store/referral.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-pooled-task-page',
    templateUrl: './referral-pooled-task.page.html',
})
export class ReferralPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Journal';
    referralPooledTaskResult$!: Observable<ReferralTaskSummaryResult>;
    referralPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No Referral Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No Referral', style: {class: 'col-0-25'}},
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
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.referralPooledTaskResult$ = this.store.pipe(select(selectReferralPooledTaskResult));
        this.referralPooledCountTask$ = this.store.pipe(select(selectReferralPooledCountTask));
        this.store.dispatch(findPooledReferralsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledReferralAction());
    }

    createTask() {
        this.router.navigate(['Referral/Referral-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['Referral/Referral-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.paymentService.claimReferralTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.paymentService.completeReferralTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledReferralAction());
                this.store.dispatch(countPooledReferralAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledReferralsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledReferralsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

