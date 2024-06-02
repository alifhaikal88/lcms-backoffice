import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {TaskMetric} from "@app/shared/models/task-metric.model";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";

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
        private dashboardService: DashboardService) {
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

    viewWithdrawalTask(withdrawal: DashboardWithdrawal) {
        console.log("viewWithdrawalTask", withdrawal);
        switch (WithdrawalType[withdrawal.withdrawalType.toString() as keyof typeof WithdrawalType]) {
            case WithdrawalType[WithdrawalType.EDUCATION] : {
                this.router.navigate(['/withdrawal/education-withdrawals/workflow/task/', withdrawal.taskId]);
            }
        }
    }
}
