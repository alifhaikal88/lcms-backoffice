import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {DashboardService} from "@app/services/dashboard.service";
import {FrontdeskDashboardMetric} from "@app/shared/models/frontdesk-dashboard-model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-frontdesk-dashboard-page',
    templateUrl: './frontdesk-dashboard.page.html'
})
export class FrontdeskDashboardPage implements OnInit {
    metrics: TaskSummaryMetric[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findFrontdeskTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.metrics = metrics;
                }
            );
    }
}
