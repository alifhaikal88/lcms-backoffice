import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectReferralPaymentPooledCountTask,
    selectReferralPaymentPooledTaskResult
} from '../../store/referral-payment.selector';
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {UntilDestroy} from "@ngneat/until-destroy";
import {ReferralPaymentTaskSummaryResult} from "@app/shared/models/referral-payment.model";
import {PaymentModuleState} from "@app/payment/payment.state";
import {PaymentService} from "@app/services/payment.service";
import {LIMIT} from "@app/app.constants";
import {
    countPooledReferralPaymentAction,
    findPooledReferralPaymentsAction
} from "@app/payment/referral-payments/store/referral-payment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-referral-payment-pooled-task-page',
    templateUrl: './referral-payment-pooled-task.page.html',
})
export class ReferralPaymentPooledTaskPage implements OnInit, OnDestroy {
    referralPaymentPooledTaskResult$!: Observable<ReferralPaymentTaskSummaryResult>;
    referralPaymentPooledCountTask$!: Observable<number>;
    totalRecords = 0;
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
        this.referralPaymentPooledTaskResult$ = this.store.pipe(select(selectReferralPaymentPooledTaskResult));
        this.referralPaymentPooledCountTask$ = this.store.pipe(select(selectReferralPaymentPooledCountTask));
        this.store.dispatch(findPooledReferralPaymentsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledReferralPaymentAction());
    }

    createTask() {
        this.router.navigate(['ReferralPayment/Referral-Payment-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ReferralPayment/Referral-Payment-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.paymentService.claimReferralPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.paymentService.completeReferralPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledReferralPaymentAction());
                this.store.dispatch(countPooledReferralPaymentAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledReferralPaymentsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledReferralPaymentsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

