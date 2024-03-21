import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectReferralPaymentTask} from '@app/payment/referral-payments/store/referral-payment.selector';
import {ReferralPaymentTaskSummary} from '@app/shared/models/referral-payment.model';
import {findReferralPaymentTaskByTaskIdAction} from '@app/payment/referral-payments/store/referral-payment.action';

@Component({
    selector: 'lcms-referral-payment-task-detail-page',
    template: `
        <lcms-referral-payment-task-page
            [referralPaymentTask]="referralPaymentTask$ | async">
        </lcms-referral-payment-task-page>
    `
})

export class ReferralPaymentTaskDetailPage implements OnInit {
    referralPaymentTask$: Observable<ReferralPaymentTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.referralPaymentTask$ = this.store.pipe(select(selectReferralPaymentTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findReferralPaymentTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
