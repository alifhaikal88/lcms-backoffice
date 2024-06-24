import {Component, OnInit, OnDestroy, Input} from '@angular/core';
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {QueueLedgerMetric} from "@app/shared/models/queue-ledger-metric.model";

@UntilDestroy()
@Component({
    selector: 'lcms-queue-ledger-metric-card',
    templateUrl: './queue-ledger-metric.card.html',
})
export class QueueLedgerMetricCard implements OnInit, OnDestroy {

    @Input() metric: QueueLedgerMetric = null;

    constructor() {
    }

    ngOnInit(): void {
    }

    ngOnDestroy(): void {
    }
}
