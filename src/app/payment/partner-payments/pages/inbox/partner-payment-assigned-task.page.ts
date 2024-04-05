import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectPartnerPaymentAssignedCountTask,
    selectPartnerPaymentAssignedTaskResult,
} from '../../store/partner-payment.selector';
import {LIMIT} from '@app/app.constants';
import {PartnerPaymentTaskSummaryResult} from '@app/shared/models/partner-payment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {PaymentModuleState} from '@app/payment/payment.state';
import {PaymentService} from '@app/services/payment.service';
import {
    countAssignedPartnerPaymentAction,
    countPooledPartnerPaymentAction,
    findAssignedPartnerPaymentsAction
} from '../../store/partner-payment.action';

@UntilDestroy()
@Component({
    selector: 'lcms-partner-payment-assigned-task-page',
    templateUrl: './partner-payment-assigned-task.page.html',
})
export class PartnerPaymentAssignedTaskPage implements OnInit, OnDestroy {
    partnerPaymentAssignedTaskResult$!: Observable<PartnerPaymentTaskSummaryResult>;
    partnerPaymentAssignedCountTask$!: Observable<number>;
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
        this.partnerPaymentAssignedTaskResult$ = this.store.pipe(select(selectPartnerPaymentAssignedTaskResult));
        this.partnerPaymentAssignedCountTask$ = this.store.pipe(select(selectPartnerPaymentAssignedCountTask));
        this.store.dispatch(findAssignedPartnerPaymentsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedPartnerPaymentAction());
    }

    createTask() {
        this.router.navigate(['payment/partner-payments/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['payment/partner-payments/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.paymentService.completePartnerPaymentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedPartnerPaymentAction());
                this.store.dispatch(countPooledPartnerPaymentAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedPartnerPaymentsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedPartnerPaymentsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

