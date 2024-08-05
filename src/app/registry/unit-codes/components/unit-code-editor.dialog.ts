import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UnitCode} from "@app/shared/models/unit-code.model";

@Component({
    selector: 'lcms-unit-code-editor-dialog',
    templateUrl: './unit-code-editor.dialog.html'
})

export class UnitCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() unitCode: UnitCode | null = null;
    @Output() onSave: EventEmitter<UnitCode> = new EventEmitter<UnitCode>();
    @Output() onUpdate: EventEmitter<UnitCode> = new EventEmitter<UnitCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateUnitCode() {
        const value: UnitCode = {
            ...this.unitCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addUnitCode() {
        const tag: UnitCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.unitCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({unitCode: this.unitCode}); // todo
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
