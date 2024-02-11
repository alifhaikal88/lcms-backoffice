import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Event} from "@app/shared/models/event.model";

@Component({
    selector: 'lcms-event-editor-dialog',
    templateUrl: './event-editor.dialog.html'
})

export class EventEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() event!: Event;
    @Output() onAdd: EventEmitter<Event> = new EventEmitter<Event>();
    @Output() onUpdate: EventEmitter<Event> = new EventEmitter<Event>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateEvent() {
        const value: Event = {
            ...this.event,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEvent() {
        const tag: Event = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.event != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.event);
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
