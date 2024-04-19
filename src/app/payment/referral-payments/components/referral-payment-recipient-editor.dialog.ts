import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ReferralPayment} from '@app/shared/models/referral-payment.model';
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {ReferralPaymentRecipient} from "@app/shared/models/referral-payment-recipient.model";

@Component({
    selector: 'lcms-referral-payment-recipient-editor-dialog',
    templateUrl: './referral-payment-recipient-editor.dialog.html'
})

export class ReferralPaymentRecipientEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() referralPayment!: ReferralPayment;
    @Input() referralPaymentRecipient!: ReferralPaymentRecipient | null;
    @Output() onAdd: EventEmitter<ReferralPaymentRecipient> = new EventEmitter<ReferralPaymentRecipient>();
    @Output() onUpdate: EventEmitter<ReferralPaymentRecipient> = new EventEmitter<ReferralPaymentRecipient>();
    @Output() onDelete: EventEmitter<ReferralPaymentRecipient> = new EventEmitter<ReferralPaymentRecipient>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            name: [null, Validators.required],
            identityNo: [null, Validators.required],
            paymentMethod: [PaymentMethod.EFT, Validators.required],
            bankAccountNo: [null, Validators.required],
            bankCode: [null, Validators.required],
            address1: [null, Validators.required],
            address2: [null, Validators.required],
            address3: [null, Validators.required],
            postcode: [null, Validators.required],
            stateCode: [null, Validators.required],
            phone: [null, Validators.required],
            mobile: [null, Validators.required],
            email: [null, Validators.required],
            amount: [0.00, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateRecipient() {
        const value: ReferralPaymentRecipient = {
            ...this.referralPaymentRecipient,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addRecipient() {
        const tag: ReferralPaymentRecipient = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.referralPaymentRecipient != null;
        if (this.isEdit) {
            if (this.referralPaymentRecipient) {
                this.editorForm.patchValue(this.referralPaymentRecipient);
            } else {
                this.editorForm.reset();
            }
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            part: null,
            store: null,
            quantity: 0.00,
        });
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onDelete.unsubscribe();
    }
}
