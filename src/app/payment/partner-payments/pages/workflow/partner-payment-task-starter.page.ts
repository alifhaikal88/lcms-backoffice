import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startPartnerPaymentTaskAction} from '@app/payment/partner-payments/store/partner-payment.action';
import {PartnerPaymentTaskStarter} from "@app/shared/models/partner-payment-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-partner-payment-task-starter-page',
    templateUrl: './partner-payment-task-starter.page.html'
})

export class PartnerPaymentTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            paymentType: [null, Validators.required],
            partner : [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: PartnerPaymentTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startPartnerPaymentTaskAction(value));
    }
}
