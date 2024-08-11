import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ReceiptTransactionQueue} from "@app/shared/models/receipt-transaction-queue.model";

@Component({
    selector: 'lcms-receipt-transaction-queue-editor-dialog',
    templateUrl: './receipt-transaction-queue-editor.dialog.html'
})

export class ReceiptTransactionQueueEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() queue!: ReceiptTransactionQueue;
    @Output() onAdd: EventEmitter<ReceiptTransactionQueue> = new EventEmitter<ReceiptTransactionQueue>();
    @Output() onUpdate: EventEmitter<ReceiptTransactionQueue> = new EventEmitter<ReceiptTransactionQueue>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            body: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateReceiptTransactionQueue() {
        const value: ReceiptTransactionQueue = {
            ...this.queue,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addReceiptTransactionQueue() {
        const tag: ReceiptTransactionQueue = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.queue != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.queue);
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
