import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ReferralPayment} from '@app/shared/models/referral-payment.model';
import {ReferralPaymentTransaction} from '@app/shared/models/referral-payment-transaction.model';

@Component({
    selector: 'lcms-referral-payment-transaction-editor-dialog',
    templateUrl: './referral-payment-transaction-editor.dialog.html'
})

export class ReferralPaymentTransactionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() referralPayment!: ReferralPayment;
    @Input() referralPaymentTransaction!: ReferralPaymentTransaction | null;
    @Output() onAdd: EventEmitter<ReferralPaymentTransaction> = new EventEmitter<ReferralPaymentTransaction>();
    @Output() onUpdate: EventEmitter<ReferralPaymentTransaction> = new EventEmitter<ReferralPaymentTransaction>();
    @Output() onDelete: EventEmitter<ReferralPaymentTransaction> = new EventEmitter<ReferralPaymentTransaction>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            accountCode: [null, Validators.required],
            debit: [null, Validators.required],
            credit: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateTransaction() {
        const value: ReferralPaymentTransaction = {
            ...this.referralPaymentTransaction,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addTransaction() {
        const tag: ReferralPaymentTransaction = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.referralPaymentTransaction != null;
        if (this.isEdit) {
            if (this.referralPaymentTransaction) {
                this.editorForm.patchValue(this.referralPaymentTransaction);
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
