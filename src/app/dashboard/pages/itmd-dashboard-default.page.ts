import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from "@app/services/dashboard.service";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {NumberMetric} from "@app/shared/models/number-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-itmd-dashboard-page',
    templateUrl: './itmd-dashboard-default.page.html'
})
export class ItmdDashboardDefaultPage implements OnInit {
    taskSummaryMetrics: TaskSummaryMetric[] = [];
    numberMetrics: NumberMetric[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findItmdNumberMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.numberMetrics = metrics;
                }
            );
        this.dashboardService.findItmdTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskSummaryMetrics = metrics;
                }
            );
    }

}

