import {Component, Input, OnDestroy, OnInit} from '@angular/core';
import {UntilDestroy} from "@ngneat/until-destroy";
import {DormantLeaderboardMetric} from "@app/shared/models/dormant-leaderboard-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-dormant-leaderboard-metric-card',
    templateUrl: './dormant-leaderboard-metric-card.component.html',
})
export class DormantLeaderboardMetricCard implements OnInit, OnDestroy {

    @Input() metric: DormantLeaderboardMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
