import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {PartnerPayment} from "@app/shared/models/partner-payment.model";

@Component({
    selector: 'lcms-partner-payment-editor-dialog',
    templateUrl: './partner-payment-editor.dialog.html'
})

export class PartnerPaymentEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() partnerPayment!: PartnerPayment | null;

    @Output() update: EventEmitter<PartnerPayment> = new EventEmitter<PartnerPayment>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: PartnerPayment = {
            ...this.partnerPayment,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.partnerPayment) {
            this.editorForm.patchValue(this.partnerPayment);
        } else {
            this.editorForm.reset();
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.update.unsubscribe();
    }
}
