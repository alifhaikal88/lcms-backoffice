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
import {MsdDashboardMetric} from "@app/shared/models/msd-dashboard-model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-page',
    templateUrl: './msd-dashboard.page.html'
})
export class MsdDashboardPage implements OnInit {
    dashboard: MsdDashboardMetric;
    metrics: MsdDashboardMetric[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
        this.dashboardService.findMsdDashboardMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.metrics = metrics;
                }
            );
    }

}
