import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardPayment} from "@app/shared/models/dashboard-payment.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";
import {PaymentType} from "@app/shared/models/payment-type.enum";
import {PaymentCategory} from "@app/shared/models/payment-category.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-fd-dashboard',
    templateUrl: './fd-dashboard-default.page.html'
})
export class FdDashboardDefaultPage implements OnInit {
    display = false;
    taskMetrics: TaskMetric[] = [];
    payments: DashboardPayment[] = []

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findFdTaskMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskMetrics = metrics;
                }
            );

        this.dashboardService.findRecentDashboardPayments().pipe(
            untilDestroyed(this))
            .subscribe(payments => {
                    this.payments = payments;
                }
            );
    }

    viewPaymentTask(payment: DashboardPayment) {
        console.log("viewPaymentTask", payment);
        switch (PaymentType[payment.paymentType.toString() as keyof typeof PaymentType]) {
            case PaymentType[PaymentCategory.PARTNER] : {
                this.router.navigate(['/payment/education-payments/workflow/task/', payment.taskId]);
            }
        }
    }
}
