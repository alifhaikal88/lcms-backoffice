import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {ContributorMetric} from "@app/shared/models/contributor-metric.model";

@Component({
    selector: 'lcms-contributor-metric-card',
    templateUrl: './contributor-metric.card.html',
})
export class ContributorMetricCard implements OnInit, OnDestroy {

    @Input() metric: ContributorMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
