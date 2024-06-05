import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {NumberMetric} from "@app/shared/models/number-metric.model";

@Component({
    selector: 'lcms-number-metric-card',
    templateUrl: './number-metric.card.html',
})
export class NumberMetricCard implements OnInit, OnDestroy {

    @Input() metric: NumberMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
