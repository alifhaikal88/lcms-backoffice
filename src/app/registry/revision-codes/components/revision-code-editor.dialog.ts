import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {RevisionCode} from "@app/shared/models/revision-code.model";

@Component({
    selector: 'lcms-revision-code-editor-dialog',
    templateUrl: './revision-code-editor.dialog.html'
})

export class RevisionCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() revisionCode: RevisionCode | null = null;
    @Output() onSave: EventEmitter<RevisionCode> = new EventEmitter<RevisionCode>();
    @Output() onUpdate: EventEmitter<RevisionCode> = new EventEmitter<RevisionCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateRevisionCode() {
        const value: RevisionCode = {
            ...this.revisionCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addRevisionCode() {
        const code: RevisionCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(code);
        this.hide();
    }

    show() {
        this.isEdit = this.revisionCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.revisionCode);
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onSave.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
