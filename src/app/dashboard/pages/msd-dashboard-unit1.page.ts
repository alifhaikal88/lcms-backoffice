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
    selector: 'lcms-msd-dashboard-unit1',
    templateUrl: './msd-dashboard-unit1.page.html'
})
export class MsdDashboardUnit1Page implements OnInit {
    display = false;
    taskMetrics: TaskMetric[] = [];
    withdrawals: DashboardWithdrawal[] = []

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
    }
}
