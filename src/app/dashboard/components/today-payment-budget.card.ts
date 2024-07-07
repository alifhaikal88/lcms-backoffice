import {Component, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {PaymentBudgetMetric} from "@app/shared/models/payment-budget-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-today-payment-budget',
    templateUrl: './today-payment-budget.card.html',
})
export class TodayPaymentBudgetCard implements OnInit, OnDestroy {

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
