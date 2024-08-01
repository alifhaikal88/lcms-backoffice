import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {PaymentModuleState} from "@app/payment/payment.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {PaymentService} from "@app/services/payment.service";
import {PartnerPaymentTaskStarter} from "@app/shared/models/partner-payment-task-starter.model";
import {startPartnerPaymentTaskAction} from "@app/payment/partner-payments/store/partner-payment.action";

@Component({
    selector: 'partner-payment-inbox',
    templateUrl: './partner-payment-inbox.page.html',
})
export class PartnerPaymentInboxPage {
    displayDrafter: boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
    }

    onDraft(drafter: PartnerPaymentTaskStarter) {
        this.store.dispatch(startPartnerPaymentTaskAction(drafter))
    }
}
