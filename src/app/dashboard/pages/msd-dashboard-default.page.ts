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

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-default-page',
    templateUrl: './msd-dashboard-default.page.html'
})
export class MsdDashboardDefaultPage implements OnInit {
    taskSummaryMetrics: TaskSummaryMetric[] = [];
    numberMetrics: NumberMetric[] = [];
    tasks: DummyTask[] = [];

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService,
        private dummyService: DummyService) {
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

        this.dummyService.getTasks().then((data) => {
            this.tasks = data;
        });

    }

}


