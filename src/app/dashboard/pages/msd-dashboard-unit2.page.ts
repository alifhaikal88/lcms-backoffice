import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";
import {Subscription} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-unit2',
    templateUrl: './msd-dashboard-unit2.page.html'
})
export class MsdDashboardUnit2Page implements OnInit {
    taskSummaryMetrics: TaskSummaryMetric[] = [];
    withdrawals: DashboardWithdrawal[] = []
    contributionStats: number[] = [];
    withdrawalStats: number[] = [];
    contributionVsWithdrawal: any;
    barOptions: any;
    subscriptions = new Subscription();

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {

        this.dashboardService.findMsdTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskSummaryMetrics = metrics;
                }
            );

        this.dashboardService.findRecentDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.withdrawals = withdrawals;
                }
            );

        this.subscriptions.add(
            this.dashboardService.findMonthlyContributionStatistic().subscribe({
                next: (stats) => {
                    this.contributionStats = stats;
                    this.updateChartData();
                },
                error: (err) => console.error('Error fetching contribution stats:', err)
            })
        );

        // Similarly for withdrawals, assuming another service function exists
        this.subscriptions.add(
            this.dashboardService.findMonthlyWithdrawalStatistic().subscribe({
                next: (stats) => {
                    this.withdrawalStats = stats;
                    this.updateChartData();
                },
                error: (err) => console.error('Error fetching withdrawal stats:', err)
            })
        );

        // chart options
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        const textColorSecondary = documentStyle.getPropertyValue(
            '--text-color-secondary'
        );
        const surfaceBorder =
            documentStyle.getPropertyValue('--surface-border');


        this.barOptions = {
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
                            return '$' + value ;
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

    updateChartData(): void {
        const documentStyle = getComputedStyle(document.documentElement);
        this.contributionVsWithdrawal = {
            labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
            datasets: [
                {
                    label: 'Contribution',
                    backgroundColor: documentStyle.getPropertyValue('--primary-500'),
                    barThickness: 15,
                    borderRadius: 15,
                    data: this.contributionStats,
                },
                {
                    label: 'Withdrawal',
                    backgroundColor: '#D52225',
                    barThickness: 15,
                    borderRadius: 15,
                    data: this.withdrawalStats,
                },
            ],
        };
    }

    ngOnDestroy(): void {
        this.subscriptions.unsubscribe();
    }
}

