import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EmailNotificationQueue} from "@app/shared/models/email-notification-queue.model";

@Component({
    selector: 'lcms-email-notification-queue-editor-dialog',
    templateUrl: './email-notification-queue-editor.dialog.html'
})

export class EmailNotificationQueueEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() queue!: EmailNotificationQueue;
    @Output() onAdd: EventEmitter<EmailNotificationQueue> = new EventEmitter<EmailNotificationQueue>();
    @Output() onUpdate: EventEmitter<EmailNotificationQueue> = new EventEmitter<EmailNotificationQueue>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            body: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateEmailNotificationQueue() {
        const value: EmailNotificationQueue = {
            ...this.queue,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEmailNotificationQueue() {
        const tag: EmailNotificationQueue = {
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
