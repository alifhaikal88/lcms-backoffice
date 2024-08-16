import {Component, OnInit} from '@angular/core';
import {LfService} from "@app/services/lf.service";
import {Subscription} from "rxjs";
import {LayoutService} from "@app/layout/service/app.layout.service";
import {RemoteEntry} from "@app/shared/models/remote-entry.model";

@Component({
    selector: 'lcms-lf-page',
    templateUrl: './lf-page.component.html'
})
export class LfPage implements OnInit {
    rootEntries: RemoteEntry[] = [];
    chartPlugins: any;
    fileChart: any;
    fileChartOptions: any;
    subscription: Subscription;

    constructor(private lfService: LfService,
                private layoutService: LayoutService) {
    }

    ngOnInit(): void {
        this.load();
        this.initChart();
    }

    load(): void {
        this.lfService.findRootEntries().subscribe(
            (files: RemoteEntry[]) => {
                this.rootEntries = files;
            },
            (error) => {
                console.error('Error loading root files:', error);
            }
        );
    }

    initChart() {
        const documentStyle = getComputedStyle(document.documentElement);
        const textColor = documentStyle.getPropertyValue('--text-color');
        this.chartPlugins = [
            {
                beforeDraw: function (chart: any) {
                    let ctx = chart.ctx;
                    let width = chart.width;
                    let height = chart.height;
                    let fontSize = 1.5;
                    let oldFill = ctx.fillStyle;

                    ctx.restore();
                    ctx.font = fontSize + 'rem sans-serif';
                    ctx.textBaseline = 'middle';

                    let text = 'Free Space';
                    let text2 = 50 + 'GB / ' + 80 + 'GB';
                    let textX = Math.round(
                        (width - ctx.measureText(text).width) / 2
                    );
                    let textY = (height + chart.chartArea.top) / 2.25;

                    let text2X = Math.round(
                        (width - ctx.measureText(text).width) / 2.1
                    );
                    let text2Y = (height + chart.chartArea.top) / 1.75;

                    ctx.fillStyle =
                        chart.config.data.datasets[0].backgroundColor[0];
                    ctx.fillText(text, textX, textY);
                    ctx.fillText(text2, text2X, text2Y);
                    ctx.fillStyle = oldFill;
                    ctx.save();
                },
            },
        ];

        this.fileChart = {
            datasets: [
                {
                    data: [300, 100],
                    backgroundColor: [
                        documentStyle.getPropertyValue('--primary-600'),
                        documentStyle.getPropertyValue('--primary-100'),
                    ],
                    hoverBackgroundColor: [
                        documentStyle.getPropertyValue('--primary-700'),
                        documentStyle.getPropertyValue('--primary-200'),
                    ],
                    borderColor: 'transparent',
                    fill: true,
                },
            ],
        };

        this.fileChartOptions = {
            animation: {
                duration: 0,
            },
            cutout: '90%',
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                    },
                },
            },
        };
    }

}

