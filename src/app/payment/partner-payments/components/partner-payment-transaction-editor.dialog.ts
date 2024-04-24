import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {PartnerPayment} from '@app/shared/models/partner-payment.model';
import {PartnerPaymentTransaction} from '@app/shared/models/partner-payment-transaction.model';

@Component({
    selector: 'lcms-partner-payment-transaction-editor-dialog',
    templateUrl: './partner-payment-transaction-editor.dialog.html'
})

export class PartnerPaymentTransactionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() partnerPayment!: PartnerPayment;
    @Input() partnerPaymentTransaction!: PartnerPaymentTransaction | null;
    @Output() onAdd: EventEmitter<PartnerPaymentTransaction> = new EventEmitter<PartnerPaymentTransaction>();
    @Output() onUpdate: EventEmitter<PartnerPaymentTransaction> = new EventEmitter<PartnerPaymentTransaction>();
    @Output() onDelete: EventEmitter<PartnerPaymentTransaction> = new EventEmitter<PartnerPaymentTransaction>();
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
        const value: PartnerPaymentTransaction = {
            ...this.partnerPaymentTransaction,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addTransaction() {
        const tag: PartnerPaymentTransaction = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.partnerPaymentTransaction != null;
        if (this.isEdit) {
            if (this.partnerPaymentTransaction) {
                this.editorForm.patchValue(this.partnerPaymentTransaction);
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
