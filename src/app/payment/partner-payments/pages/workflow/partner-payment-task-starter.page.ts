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
    totalAmount: number = 0;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            cappedAmount: [100000.00, Validators.required],
            paymentType: [null, Validators.required],
            partner: [null, Validators.required],
        });
        this.onPaymentTypeChange();

    }

    ngOnInit(): void {
    }

    onPaymentTypeChange() {
        this.editorForm.get('paymentType').valueChanges.subscribe(selectedValue => {
            console.log(selectedValue);
        });
    }

    doDraft() {
        const value: PartnerPaymentTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startPartnerPaymentTaskAction(value));
    }
}
