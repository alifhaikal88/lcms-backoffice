import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {PositionCode} from "@app/shared/models/position-code.model";

@Component({
    selector: 'lcms-position-code-editor-dialog',
    templateUrl: './position-code-editor.dialog.html'
})

export class PositionCodeEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() positionCode!: PositionCode;
    @Output() onSave: EventEmitter<PositionCode> = new EventEmitter<PositionCode>();
    @Output() onUpdate: EventEmitter<PositionCode> = new EventEmitter<PositionCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updatePositionCode() {
        const value: PositionCode = {
            ...this.positionCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addPositionCode() {
        const tag: PositionCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.positionCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.positionCode);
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
