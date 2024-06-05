import {Component, OnInit, OnDestroy} from '@angular/core';
import {interval, Subscription} from 'rxjs';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardPayment} from "@app/shared/models/dashboard-payment.model";
import {PaymentBudgetMetric} from "@app/shared/models/payment-budget-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-today-payment-budget-progress-bar-card',
    templateUrl: './today-payment-budget-progress-bar.card.html',
})
export class TodayPaymentBudgetProgressBarCard implements OnInit, OnDestroy {

    metric: PaymentBudgetMetric = null;

    constructor(
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdTodayPaymentBudget().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.metric = metric;
                }
            );
    }

    ngOnDestroy(): void {
    }
}
