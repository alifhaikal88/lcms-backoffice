import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {StateCode} from "@app/shared/models/state-code.model";

@Component({
    selector: 'lcms-state-code-editor-dialog',
    templateUrl: './state-code-editor.dialog.html'
})

export class StateCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() stateCode!: StateCode;
    @Output() onSave: EventEmitter<StateCode> = new EventEmitter<StateCode>();
    @Output() onUpdate: EventEmitter<StateCode> = new EventEmitter<StateCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateStateCode() {
        const value: StateCode = {
            ...this.stateCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addStateCode() {
        const tag: StateCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.stateCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.stateCode);
        } else {
            this.editorForm.reset();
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
