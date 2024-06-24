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
import {TaskLedgerMetric} from "@app/shared/models/task-ledger-metric.model";
import {QueueLedgerMetric} from "@app/shared/models/queue-ledger-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-alt1-page',
    templateUrl: './msd-dashboard-alt1.page.html'
})
export class MsdDashboardAlt1Page implements OnInit {
    contributorMetric: ContributorMetric = null;
    rankMetrics: NumberMetric[] = [];
    withdrawalTaskLedgerMetric: TaskLedgerMetric;
    smsQueueLedgerMetric: QueueLedgerMetric;
    emailQueueLedgerMetric: QueueLedgerMetric;
    applicationQueueLedgerMetric: QueueLedgerMetric;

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
        this.dashboardService.findMsdWithdrawalTaskLedgerMetric().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.withdrawalTaskLedgerMetric = metrics;
                }
            );
        this.dashboardService.findMsdSmsQueueLedgerLedgerMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.smsQueueLedgerMetric = metric;
                }
            );
        this.dashboardService.findMsdEmailQueueLedgerLedgerMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.emailQueueLedgerMetric = metric;
                }
            );
        this.dashboardService.findMsdApplicationQueueLedgerLedgerMetric().pipe(
            untilDestroyed(this))
            .subscribe(metric => {
                    this.applicationQueueLedgerMetric = metric;
                }
            );
    }
}


