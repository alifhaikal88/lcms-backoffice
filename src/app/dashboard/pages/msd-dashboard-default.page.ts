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
    retentionBarData: any;
    retentionBarOptions: any;
    participationBarData: any;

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

        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue(
            '--text-color-secondary'
        );
        const surfaceBorder =
            documentStyle.getPropertyValue('--surface-border');

        this.retentionBarData = {
            labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
            datasets: [
                {
                    label: 'Contribution',
                    backgroundColor:
                        documentStyle.getPropertyValue('--primary-500'),
                    barThickness: 12,
                    borderRadius: 12,
                    data: [65, 59, 80, 81, 56, 55, 40, 0, 0, 0 ,0, 0],
                },
                {
                    label: 'Withdrawal',
                    backgroundColor: '#FAB918',
                    barThickness: 12,
                    borderRadius: 12,
                    data: [35, 19, 40, 61, 16, 45, 30, 0, 0, 0 ,0, 0],
                },
            ],
        };

        this.participationBarData = {
            labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
            datasets: [
                {
                    label: 'Compulsory',
                    backgroundColor:
                        documentStyle.getPropertyValue('--primary-500'),
                    barThickness: 12,
                    borderRadius: 12,
                    data: [650, 590, 800, 810, 560, 550, 400, 0, 0, 0 ,0, 0],
                },
                {
                    label: 'Voluntary',
                    backgroundColor: '#FAB918',
                    barThickness: 12,
                    borderRadius: 12,
                    data: [5, 7, 6, 5, 8, 3, 9, 0, 0, 0 ,0, 0],
                },
            ],
        };

        this.retentionBarOptions = {
            animation: {
                duration: 0,
            },
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        usePointStyle: true,
                        font: {
                            weight: 700,
                        },
                        padding: 28,
                    },
                    position: 'top',
                },
            },
            scales: {
                x: {
                    ticks: {
                        color: textColorSecondary,
                        font: {
                            weight: 500,
                        },
                    },
                    grid: {
                        display: false,
                        drawBorder: false,
                    },
                },
                y: {
                    ticks: {
                        callback(value: number) {
                            return '$' + value + 'k';
                        },
                        color: textColorSecondary,
                    },
                    grid: {
                        color: surfaceBorder,
                        drawBorder: false,
                    },
                },
            },
        };
    }

}


