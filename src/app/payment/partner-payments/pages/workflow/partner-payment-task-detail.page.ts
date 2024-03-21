import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectPartnerPaymentTask} from '@app/payment/partner-payments/store/partner-payment.selector';
import {PartnerPaymentTaskSummary} from '@app/shared/models/partner-payment.model';
import {findPartnerPaymentTaskByTaskIdAction} from '@app/payment/partner-payments/store/partner-payment.action';

@Component({
    selector: 'lcms-partner-payment-task-detail-page',
    template: `
        <lcms-partner-payment-task-page
            [partnerPaymentTask]="partnerPaymentTask$ | async">
        </lcms-partner-payment-task-page>
    `
})

export class PartnerPaymentTaskDetailPage implements OnInit {
    partnerPaymentTask$: Observable<PartnerPaymentTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.partnerPaymentTask$ = this.store.pipe(select(selectPartnerPaymentTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findPartnerPaymentTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
