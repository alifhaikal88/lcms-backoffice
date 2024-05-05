import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startReferralPaymentTaskAction} from '@app/payment/referral-payments/store/referral-payment.action';
import {ReferralPaymentTaskStarter} from "@app/shared/models/referral-payment-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {PaymentType} from "@app/shared/models/payment-type.enum";

@Component({
    selector: 'lcms-referral-payment-task-starter-page',
    templateUrl: './referral-payment-task-starter.page.html'
})

export class ReferralPaymentTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            paymentType: [PaymentType.DND, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ReferralPaymentTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startReferralPaymentTaskAction(value));
    }
}
