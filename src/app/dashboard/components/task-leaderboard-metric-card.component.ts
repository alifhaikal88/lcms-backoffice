import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy} from "@ngneat/until-destroy";
import {TaskLeaderboardMetric} from "@app/shared/models/task-leaderboard-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-task-leaderboard-metric-card',
    templateUrl: './task-leaderboard-metric-card.component.html',
})
export class TaskLeaderboardMetricCard implements OnInit, OnDestroy {

    @Input() metric: TaskLeaderboardMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
