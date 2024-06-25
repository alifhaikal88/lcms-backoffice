import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {QueueLeaderboardMetric} from "@app/shared/models/queue-leaderboard-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-queue-leaderboard-metric-card',
    templateUrl: './queue-leaderboard-metric.card.html',
})
export class QueueLeaderboardMetricCard implements OnInit, OnDestroy {

    @Input() metric: QueueLeaderboardMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
