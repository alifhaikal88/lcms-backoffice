import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {Subscription} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-unit2',
    templateUrl: './msd-dashboard-unit2.page.html'
})
export class MsdDashboardUnit2Page implements OnInit {
    taskSummaryMetrics: TaskSummaryMetric[] = [];
    withdrawals: DashboardWithdrawal[] = []

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {

        this.dashboardService.findMsdTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskSummaryMetrics = metrics;
                }
            );

        this.dashboardService.findRecentDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.withdrawals = withdrawals;
                }
            );

    }

    ngOnDestroy(): void {
    }
}

