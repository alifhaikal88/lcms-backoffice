import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {PaymentModuleState} from "@app/payment/payment.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {PaymentService} from "@app/services/payment.service";
import {ReferralPaymentTaskStarter} from "@app/shared/models/referral-payment-task-starter.model";
import {startReferralPaymentTaskAction} from "@app/payment/referral-payments/store/referral-payment.action";

@Component({
    selector: 'referral-payment-inbox',
    templateUrl: './referral-payment-inbox.page.html',
})
export class ReferralPaymentInboxPage {
    displayDrafter: boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
    }

    onDraft(drafter: ReferralPaymentTaskStarter) {
        this.store.dispatch(startReferralPaymentTaskAction(drafter))
    }
}
