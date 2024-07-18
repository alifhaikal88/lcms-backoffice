import {Component, OnDestroy, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from '@app/services/dashboard.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ContributorMetric} from '@app/shared/models/contributor-metric.model';
import {NumberMetric} from '@app/shared/models/number-metric.model';
import {TaskLeaderboardMetric} from '@app/shared/models/task-leaderboard-metric.model';
import {QueueLeaderboardMetric} from '@app/shared/models/queue-leaderboard-metric.model';
import {ConfirmationService} from 'primeng/api';
import {DormantLeaderboardMetric} from "@app/shared/models/dormant-leaderboard-metric.model";
import {ContributorTrendMetric} from "@app/shared/models/contributor-trend-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-alt1-page',
    templateUrl: './msd-dashboard-alt1.page.html',
})
export class MsdDashboardAlt1Page implements OnInit, OnDestroy {
    contributorMetric: ContributorMetric = null;
    contributorTrendMetric: ContributorTrendMetric = null;
    rankMetrics: NumberMetric[] = [];
    dormantTaskLeaderboardMetric: DormantLeaderboardMetric;
    withdrawalTaskLeaderboardMetric: TaskLeaderboardMetric;
    smsQueueLeaderboardMetric: QueueLeaderboardMetric;
    emailQueueLeaderboardMetric: QueueLeaderboardMetric;
    applicationQueueLeaderboardMetric: QueueLeaderboardMetric;
    autoRefreshEnabled = false;
    private autoRefreshInterval: any;

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService
    ) {
    }

    ngOnInit(): void {
        this.loadData();
    }

    ngOnDestroy(): void {
        if (this.autoRefreshInterval) {
            clearInterval(this.autoRefreshInterval);
        }
    }

    loadData(): void {
        this.dashboardService
            .findMsdContributorMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metric) => {
                this.contributorMetric = metric;
            });
        this.dashboardService
            .findMsdContributorTrendMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metric) => {
                this.contributorTrendMetric = metric;
            });

        this.dashboardService
            .findMsdContributorRankMetrics()
            .pipe(untilDestroyed(this))
            .subscribe((metrics) => {
                this.rankMetrics = metrics;
            });

        this.dashboardService
            .findMsdDormantLeaderboardMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metrics) => {
                this.dormantTaskLeaderboardMetric = metrics;
            });

        this.dashboardService
            .findMsdWithdrawalTaskLeaderboardMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metrics) => {
                this.withdrawalTaskLeaderboardMetric = metrics;
            });

        this.dashboardService
            .findMsdSmsQueueLeaderboardLeaderboardMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metric) => {
                this.smsQueueLeaderboardMetric = metric;
            });

        this.dashboardService
            .findMsdEmailQueueLeaderboardLeaderboardMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metric) => {
                this.emailQueueLeaderboardMetric = metric;
            });

        this.dashboardService
            .findMsdApplicationQueueLeaderboardLeaderboardMetric()
            .pipe(untilDestroyed(this))
            .subscribe((metric) => {
                this.applicationQueueLeaderboardMetric = metric;
            });
    }

    toggleAutoRefresh(): void {
        if (this.autoRefreshEnabled) {
            this.autoRefreshInterval = setInterval(() => {
                this.loadData();
            }, 30000); // Adjust the interval as needed (e.g., 30000ms = 30 seconds)
        } else {
            if (this.autoRefreshInterval) {
                clearInterval(this.autoRefreshInterval);
            }
        }
    }
}
