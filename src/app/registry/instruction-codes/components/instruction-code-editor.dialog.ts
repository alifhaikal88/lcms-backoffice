import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {InstructionCode} from "@app/shared/models/instruction-code.model";

@Component({
    selector: 'lcms-instruction-code-editor-dialog',
    templateUrl: './instruction-code-editor.dialog.html'
})

export class InstructionCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() instructionCode: InstructionCode | null = null;
    @Output() onSave: EventEmitter<InstructionCode> = new EventEmitter<InstructionCode>();
    @Output() onUpdate: EventEmitter<InstructionCode> = new EventEmitter<InstructionCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateInstructionCode() {
        const value: InstructionCode = {
            ...this.instructionCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addInstructionCode() {
        const code: InstructionCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(code);
        this.hide();
    }

    show() {
        this.isEdit = this.instructionCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.instructionCode);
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
