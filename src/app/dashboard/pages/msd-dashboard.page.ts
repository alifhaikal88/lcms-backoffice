import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {NumberMetric} from "@app/shared/models/number-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-page',
    templateUrl: './msd-dashboard.page.html'
})
export class MsdDashboardPage implements OnInit {
    taskSummaryMetrics: TaskSummaryMetric[] = [];
    numberMetrics: NumberMetric[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdNumberMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.numberMetrics = metrics;
                }
            );
        this.dashboardService.findMsdTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskSummaryMetrics = metrics;
                }
            );
    }

}
