import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {ContributorMetric} from "@app/shared/models/contributor-metric.model";
import {ContributorTrendMetric} from "@app/shared/models/contributor-trend-metric.model";

@Component({
    selector: 'lcms-contributor-trend-metric-card',
    templateUrl: './contributor-trend-metric.card.html',
})
export class ContributorTrendMetricCard implements OnInit, OnDestroy {

    @Input() metric: ContributorTrendMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
