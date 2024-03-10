import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Referral} from '@app/shared/models/referral.model';
import {ReferralRecipient} from '@app/shared/models/referral-recipient.model';
import {PaymentMethod} from "@app/shared/models/payment-method.enum";

@Component({
    selector: 'lcms-referral-recipient-editor-dialog',
    templateUrl: './referral-recipient-editor.dialog.html'
})

export class ReferralRecipientEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() referral!: Referral;
    @Input() referralRecipient!: ReferralRecipient | null;
    @Output() onAdd: EventEmitter<ReferralRecipient> = new EventEmitter<ReferralRecipient>();
    @Output() onUpdate: EventEmitter<ReferralRecipient> = new EventEmitter<ReferralRecipient>();
    @Output() onDelete: EventEmitter<ReferralRecipient> = new EventEmitter<ReferralRecipient>();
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
            phone: [null, Validators.required],
            mobile: [null, Validators.required],
            email: [null, Validators.required],
            amount: [0.00, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateRecipient() {
        const value: ReferralRecipient = {
            ...this.referralRecipient,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addRecipient() {
        const tag: ReferralRecipient = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.referralRecipient != null;
        if (this.isEdit) {
            if (this.referralRecipient) {
                this.editorForm.patchValue(this.referralRecipient);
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
