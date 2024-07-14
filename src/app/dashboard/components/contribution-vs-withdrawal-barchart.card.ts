import {Component, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-vs-barchart-card',
    templateUrl: './contribution-vs-withdrawal-barchart.card.html',
})
export class ContributionVsWithdrawalBarchartCard implements OnInit, OnDestroy {

    contributionStats: number[] = [];
    withdrawalStats: number[] = [];
    contributionVsWithdrawal: any;
    subscriptions = new Subscription();
    retentionBarData: any;
    retentionBarOptions: any;

    constructor(
        private router: Router,
        private dashboardService: DashboardService) {
    }

    ngOnInit(): void {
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
