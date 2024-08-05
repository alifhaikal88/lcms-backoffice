import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DischargeCode} from "@app/shared/models/discharge-code.model";

@Component({
    selector: 'lcms-discharge-code-editor-dialog',
    templateUrl: './discharge-code-editor.dialog.html'
})

export class DischargeCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dischargeCode: DischargeCode | null = null;
    @Output() onSave: EventEmitter<DischargeCode> = new EventEmitter<DischargeCode>();
    @Output() onUpdate: EventEmitter<DischargeCode> = new EventEmitter<DischargeCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required],
            reason: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updatedischargeCode() {
        const value: DischargeCode = {
            ...this.dischargeCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    adddischargeCode() {
        const tag: DischargeCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.dischargeCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({dischargeCode: this.dischargeCode}); // todo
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
