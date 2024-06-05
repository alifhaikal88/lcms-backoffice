import {Component, OnInit, OnDestroy, Input} from '@angular/core';
// import {interval, Subscription} from 'rxjs';
// import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardPayment} from "@app/shared/models/dashboard-payment.model";
import {PaymentBudgetMetric} from "@app/shared/models/payment-budget-metric.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";
import {NumberMetric} from "@app/shared/models/number-metric.model";

@Component({
    selector: 'lcms-number-metric-card',
    templateUrl: './number-metric.card.html',
})
export class NumberMetricCard implements OnInit, OnDestroy {

    @Input() metric: NumberMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
