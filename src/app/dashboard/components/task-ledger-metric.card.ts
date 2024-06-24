import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {interval, Subscription} from 'rxjs';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardPayment} from "@app/shared/models/dashboard-payment.model";
import {PaymentBudgetMetric} from "@app/shared/models/payment-budget-metric.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {TaskLedgerMetric} from "@app/shared/models/task-ledger-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-task-ledger-metric-card',
    templateUrl: './task-ledger-metric.card.html',
})
export class TaskLedgerMetricCard implements OnInit, OnDestroy {

    @Input() metric: TaskLedgerMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
