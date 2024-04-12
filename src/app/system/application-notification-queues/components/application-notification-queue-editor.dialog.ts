import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ApplicationNotificationQueue} from "@app/shared/models/application-notification-queue.model";

@Component({
    selector: 'lcms-application-notification-queue-editor-dialog',
    templateUrl: './application-notification-queue-editor.dialog.html'
})

export class ApplicationNotificationQueueEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() queue!: ApplicationNotificationQueue;
    @Output() onAdd: EventEmitter<ApplicationNotificationQueue> = new EventEmitter<ApplicationNotificationQueue>();
    @Output() onUpdate: EventEmitter<ApplicationNotificationQueue> = new EventEmitter<ApplicationNotificationQueue>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            body: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateApplicationNotificationQueue() {
        const value: ApplicationNotificationQueue = {
            ...this.queue,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addApplicationNotificationQueue() {
        const tag: ApplicationNotificationQueue = {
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
