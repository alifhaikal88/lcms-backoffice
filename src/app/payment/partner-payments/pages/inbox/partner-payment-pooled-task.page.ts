import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectPartnerPaymentPooledCountTask,
    selectPartnerPaymentPooledTaskResult
} from '../../store/partner-payment.selector';
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";
import {UntilDestroy} from "@ngneat/until-destroy";
import {PartnerPaymentTaskSummaryResult} from "@app/shared/models/partner-payment.model";
import {PaymentModuleState} from "@app/payment/payment.state";
import {PaymentService} from "@app/services/payment.service";
import {LIMIT} from "@app/app.constants";
import {
    countPooledPartnerPaymentAction,
    findPooledPartnerPaymentsAction
} from "@app/payment/partner-payments/store/partner-payment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-payment-pooled-task-page',
    templateUrl: './partner-payment-pooled-task.page.html',
})
export class PartnerPaymentPooledTaskPage implements OnInit, OnDestroy {
    partnerPaymentPooledTaskResult$!: Observable<PartnerPaymentTaskSummaryResult>;
    partnerPaymentPooledCountTask$!: Observable<number>;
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
        this.partnerPaymentPooledTaskResult$ = this.store.pipe(select(selectPartnerPaymentPooledTaskResult));
        this.partnerPaymentPooledCountTask$ = this.store.pipe(select(selectPartnerPaymentPooledCountTask));
        this.store.dispatch(findPooledPartnerPaymentsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledPartnerPaymentAction());
    }

    createTask() {
        this.router.navigate(['PartnerPayment/Partner-Payment-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['PartnerPayment/Partner-Payment-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.paymentService.claimPartnerPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.paymentService.completePartnerPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledPartnerPaymentAction());
                this.store.dispatch(countPooledPartnerPaymentAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledPartnerPaymentsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledPartnerPaymentsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

