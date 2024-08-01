import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {PaymentModuleState} from "@app/payment/payment.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {PaymentService} from "@app/services/payment.service";
import {PartnerGarnishmentTaskStarter} from "@app/shared/models/partner-garnishment-task-starter.model";
import {startPartnerGarnishmentTaskAction} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@Component({
    selector: 'partner-garnishment-inbox',
    templateUrl: './partner-garnishment-inbox.page.html',
})
export class PartnerGarnishmentInboxPage {
    displayDrafter: boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
    }

    onDraft(drafter: PartnerGarnishmentTaskStarter) {
        this.store.dispatch(startPartnerGarnishmentTaskAction(drafter))
    }
}
