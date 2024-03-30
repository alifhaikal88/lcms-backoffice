import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectReferralPaymentAssignedCountTask,
    selectReferralPaymentAssignedTaskResult,
} from '../../store/referral-payment.selector';
import {LIMIT} from '@app/app.constants';
import {ReferralPaymentTaskSummaryResult} from '@app/shared/models/referral-payment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {PaymentModuleState} from '@app/payment/payment.state';
import {PaymentService} from '@app/services/payment.service';
import {
    countAssignedReferralPaymentAction,
    countPooledReferralPaymentAction,
    findAssignedReferralPaymentsAction
} from '../../store/referral-payment.action';

@UntilDestroy()
@Component({
    selector: 'lcms-referral-payment-assigned-task-page',
    templateUrl: './referral-payment-assigned-task.page.html',
})
export class ReferralPaymentAssignedTaskPage implements OnInit, OnDestroy {
    referralPaymentAssignedTaskResult$!: Observable<ReferralPaymentTaskSummaryResult>;
    referralPaymentAssignedCountTask$!: Observable<number>;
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
        this.referralPaymentAssignedTaskResult$ = this.store.pipe(select(selectReferralPaymentAssignedTaskResult));
        this.referralPaymentAssignedCountTask$ = this.store.pipe(select(selectReferralPaymentAssignedCountTask));
        this.store.dispatch(findAssignedReferralPaymentsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedReferralPaymentAction());
    }

    createTask() {
        this.router.navigate(['payment/referralPayments/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['payment/referralPayments/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.paymentService.completeReferralPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedReferralPaymentAction());
                this.store.dispatch(countPooledReferralPaymentAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedReferralPaymentsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedReferralPaymentsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

