import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy} from "@ngneat/until-destroy";
import {TaskSummaryMetric} from "@app/shared/models/task-summary-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-task-summary-metric-card',
    templateUrl: './task-summary-metric.card.html',
})
export class TaskSummaryMetricCard implements OnInit, OnDestroy {

    @Input() metric: TaskSummaryMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
