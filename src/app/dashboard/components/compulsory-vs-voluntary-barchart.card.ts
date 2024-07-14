import {Component, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy} from "@ngneat/until-destroy";
import {DashboardService} from "@app/services/dashboard.service";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-compulsory-vs-voluntary-card',
    templateUrl: './compulsory-vs-voluntary-barchart.card.html',
})
export class CompulsoryVsVoluntaryBarchartCard implements OnInit, OnDestroy {

    contributionStats: number[] = [];
    withdrawalStats: number[] = [];
    compulsoryVsVoluntary: any;
    subscriptions = new Subscription();
    participationBarData: any;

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
    }

    updateChartData(): void {
        const documentStyle = getComputedStyle(document.documentElement);
        this.compulsoryVsVoluntary = {
            labels: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
            datasets: [
                {
                    label: 'Compulsory',
                    backgroundColor: documentStyle.getPropertyValue('--primary-500'),
                    barThickness: 15,
                    borderRadius: 15,
                    data: this.contributionStats,
                },
                {
                    label: 'Voluntary',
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
