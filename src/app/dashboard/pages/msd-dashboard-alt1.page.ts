import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {NumberMetric} from "@app/shared/models/number-metric.model";
import {ConfirmationService} from "primeng/api";
import {DummyService} from "@app/services/dummy.service";
import {DummyTask} from "@app/shared/models/dummy-task.model";
import {ContributorMetric} from "@app/shared/models/contributor-metric.model";
import {TaskLeaderboardMetric} from "@app/shared/models/task-leaderboard-metric.model";
import {QueueLeaderboardMetric} from "@app/shared/models/queue-leaderboard-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-alt1-page',
    templateUrl: './msd-dashboard-alt1.page.html'
})
export class MsdDashboardAlt1Page implements OnInit {
    contributorMetric: ContributorMetric = null;
    rankMetrics: NumberMetric[] = [];
    withdrawalTaskLeaderboardMetric: TaskLeaderboardMetric;
    smsQueueLeaderboardMetric: QueueLeaderboardMetric;
    emailQueueLeaderboardMetric: QueueLeaderboardMetric;
    applicationQueueLeaderboardMetric: QueueLeaderboardMetric;

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdContributorMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.contributorMetric = metric;
                }
            );
        this.dashboardService.findMsdContributorRankMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.rankMetrics = metrics;
                }
            );
        this.dashboardService.findMsdWithdrawalTaskLeaderboardMetric().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.withdrawalTaskLeaderboardMetric = metrics;
                }
            );
        this.dashboardService.findMsdSmsQueueLeaderboardLeaderboardMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.smsQueueLeaderboardMetric = metric;
                }
            );
        this.dashboardService.findMsdEmailQueueLeaderboardLeaderboardMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.emailQueueLeaderboardMetric = metric;
                }
            );
        this.dashboardService.findMsdApplicationQueueLeaderboardLeaderboardMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.applicationQueueLeaderboardMetric = metric;
                }
            );
    }
}


