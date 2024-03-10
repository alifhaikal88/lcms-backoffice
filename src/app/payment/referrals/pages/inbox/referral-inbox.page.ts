import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {PaymentModuleState} from "@app/payment/payment.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {PaymentService} from "@app/services/payment.service";
import {startReferralTaskAction} from "@app/payment/referrals/store/referral.action";
import {ReferralTaskStarter} from "@app/shared/models/referral-task-starter.model";

@Component({
    selector:'referral-inbox',
    templateUrl: './referral-inbox.page.html',
})
export class ReferralInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
    }

    onDraft(drafter:ReferralTaskStarter) {
        this.store.dispatch(startReferralTaskAction(drafter))
    }



}
