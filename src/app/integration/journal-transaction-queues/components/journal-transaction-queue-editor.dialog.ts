import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {JournalTransactionQueue} from "@app/shared/models/journal-transaction-queue.model";

@Component({
    selector: 'lcms-journal-transaction-queue-editor-dialog',
    templateUrl: './journal-transaction-queue-editor.dialog.html'
})

export class JournalTransactionQueueEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() queue!: JournalTransactionQueue;
    @Output() onAdd: EventEmitter<JournalTransactionQueue> = new EventEmitter<JournalTransactionQueue>();
    @Output() onUpdate: EventEmitter<JournalTransactionQueue> = new EventEmitter<JournalTransactionQueue>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            body: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateJournalTransactionQueue() {
        const value: JournalTransactionQueue = {
            ...this.queue,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addJournalTransactionQueue() {
        const tag: JournalTransactionQueue = {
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
