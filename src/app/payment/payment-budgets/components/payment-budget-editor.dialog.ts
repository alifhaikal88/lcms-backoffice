import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {PaymentBudget} from "@app/shared/models/payment-budget.model";

@Component({
    selector: 'lcms-payment-budget-editor-dialog',
    templateUrl: './payment-budget-editor.dialog.html'
})
export class PaymentBudgetEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() paymentBudget: PaymentBudget | null = null;
    @Output() onAdd: EventEmitter<PaymentBudget> = new EventEmitter<PaymentBudget>();
    @Output() onUpdate: EventEmitter<PaymentBudget> = new EventEmitter<PaymentBudget>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updatePaymentBudget() {
        const value: PaymentBudget = {
            ...this.paymentBudget,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addPaymentBudget() {
        const tag: PaymentBudget = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.paymentBudget != null;
        if (this.isEdit) {
            this.editorForm.patchValue({paymentBudget: this.paymentBudget}); // todo
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
