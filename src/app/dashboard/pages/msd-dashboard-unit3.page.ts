import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {DummyTask} from "@app/shared/models/dummy-task.model";
import {DummyService} from "@app/services/dummy.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-unit3',
    templateUrl: './msd-dashboard-unit3.page.html'
})
export class MsdDashboardUnit3Page implements OnInit {
    display = false;
    taskMetrics: TaskMetric[] = [];
    withdrawals: DashboardWithdrawal[] = []

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService,
        private dummyService: DummyService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdTaskMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskMetrics = metrics;
                }
            );

        this.dashboardService.findRecentDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.withdrawals = withdrawals;
                }
            );
    }
}
