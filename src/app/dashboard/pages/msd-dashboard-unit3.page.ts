import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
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
    inServiceWithdrawals: DashboardWithdrawal[] = []
    endServiceWithdrawals: DashboardWithdrawal[] = []

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdTaskMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskMetrics = metrics;
                }
            );
        this.dashboardService.findRecentInServiceDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.inServiceWithdrawals = withdrawals;
                }
            );
        this.dashboardService.findRecentEndServiceDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.endServiceWithdrawals = withdrawals;
                }
            );
    }
}
