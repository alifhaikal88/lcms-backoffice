import {Component, OnInit} from '@angular/core';
import {Store} from '@ngrx/store';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {DashboardService} from "@app/services/dashboard.service";
import {DummyService} from "@app/services/dummy.service";
import {DashboardWithdrawal} from "@app/shared/models/dashboard-withdrawal.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-msd-dashboard-unit2',
    templateUrl: './msd-dashboard-unit2.page.html'
})
export class MsdDashboardUnit2Page implements OnInit {
    taskMetrics: TaskSummaryMetric[] = [];
    withdrawals: DashboardWithdrawal[] = []
    metrics: any[] = [];
    display = false;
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

        this.dashboardService.findMsdTaskSummaryMetrics().pipe(
            untilDestroyed(this))
            .subscribe(metrics => {
                    this.taskMetrics = metrics;
                }
            );

        this.dashboardService.findRecentDashboardWithdrawals().pipe(
            untilDestroyed(this))
            .subscribe(withdrawals => {
                    this.withdrawals = withdrawals;
                }
            );

        this.metrics = [
            {
                title: 'Contribution',
                icon: 'pi pi-shopping-cart',
                color_light: '#64B5F6',
                color_dark: '#1976D2',
                textContent: [
                    {amount: '40', text: 'Pending'},
                    {amount: '120', text: 'Completed'},
                ],
            },
            {
                title: 'Rejection',
                icon: 'pi pi-dollar',
                color_light: '#7986CB',
                color_dark: '#303F9F',
                textContent: [
                    {amount: '130', text: 'Pending'},
                    {amount: '64', text: 'Completed'},
                ],
            },
            {
                title: 'Withdrawal',
                icon: 'pi pi-users',
                color_light: '#4DB6AC',
                color_dark: '#00796B',
                textContent: [
                    {amount: 872, text: 'Pending'},
                    {amount: 25402, text: 'Completed'},
                ],
            },
            {
                title: 'Cancellation',
                icon: 'pi pi-users',
                color_light: '#4DD0E1',
                color_dark: '#0097A7',
                textContent: [
                    {amount: 3, text: 'Pending'},
                    {amount: 85, text: 'Completed'},
                ],
            },
        ];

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
                    barThickness: 15,
                    borderRadius: 15,
                    data: [65, 59, 80, 81, 56, 55, 40, 59, 39, 70, 60, 40],
                },
                {
                    label: 'Withdrawal',
                    backgroundColor: '#D52225',
                    barThickness: 15,
                    borderRadius: 15,
                    data: [35, 19, 40, 61, 16, 45, 30, 20, 15, 30, 40, 10],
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
                    barThickness: 15,
                    borderRadius: 15,
                    data: [650, 590, 800, 810, 560, 550, 400, 600, 300, 400, 700, 200],
                },
                {
                    label: 'Voluntary',
                    backgroundColor: '#FAB918',
                    barThickness: 15,
                    borderRadius: 15,
                    data: [5, 7, 6, 5, 8, 3, 9, 7, 6, 5, 4, 2],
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

