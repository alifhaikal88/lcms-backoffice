import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ReferralPaymentRecipient} from '@app/shared/models/referral-payment-recipient.model';
import {ReferralPaymentRecipientEntry} from '@app/shared/models/referral-payment-recipient-entry.model';

@Component({
    selector: 'lcms-referral-payment-recipient-entry-editor-dialog',
    templateUrl: './referral-payment-recipient-entry-editor.dialog.html'
})

export class ReferralPaymentRecipientEntryEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() referralPaymentRecipient!: ReferralPaymentRecipient;
    @Input() referralPaymentRecipientEntry!: ReferralPaymentRecipientEntry | null;
    @Output() onAdd: EventEmitter<ReferralPaymentRecipientEntry> = new EventEmitter<ReferralPaymentRecipientEntry>();
    @Output() onUpdate: EventEmitter<ReferralPaymentRecipientEntry> = new EventEmitter<ReferralPaymentRecipientEntry>();
    @Output() onDelete: EventEmitter<ReferralPaymentRecipientEntry> = new EventEmitter<ReferralPaymentRecipientEntry>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            account: [null, Validators.required],
            accountAllocation: [null, Validators.required],
            contributionCode: [null, Validators.required],
            employeeAmount: [0.00, Validators.required],
            employerAmount: [0.00, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateEntry() {
        const value: ReferralPaymentRecipientEntry = {
            ...this.referralPaymentRecipientEntry,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEntry() {
        const tag: ReferralPaymentRecipientEntry = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.referralPaymentRecipientEntry != null;
        if (this.isEdit) {
            if (this.referralPaymentRecipientEntry) {
                this.editorForm.patchValue(this.referralPaymentRecipientEntry);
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
