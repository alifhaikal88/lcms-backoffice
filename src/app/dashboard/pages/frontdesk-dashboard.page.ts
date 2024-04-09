import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardMetric} from "@app/shared/models/dashboard-model";
import {DashboardService} from "@app/services/dashboard.service";
import {DummyTask} from "@app/shared/models/dummy-task.model";
import {DummyService} from "@app/services/dummy.service";
import {FrontdeskDashboardMetric} from "@app/shared/models/frontdesk-dashboard-model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";

@UntilDestroy()
@Component({
    selector: 'lcms-frontdesk-dashboard-page',
    templateUrl: './frontdesk-dashboard.page.html'
})
export class FrontdeskDashboardPage implements OnInit {
    dashboard: FrontdeskDashboardMetric;
    metrics: FrontdeskDashboardMetric[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findFrondeskDashboardMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.metrics = metrics;
                }
            );
    }
}
