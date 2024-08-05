import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EosCode} from "@app/shared/models/eos-code.model";

@Component({
    selector: 'lcms-eos-code-editor-dialog',
    templateUrl: './eos-code-editor.dialog.html'
})

export class EosCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() eosCode: EosCode | null = null;
    @Output() onSave: EventEmitter<EosCode> = new EventEmitter<EosCode>();
    @Output() onUpdate: EventEmitter<EosCode> = new EventEmitter<EosCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required],
            employeeContribution: [false, Validators.required],
            employerContribution: [false, Validators.required],
            dndBenefit: [false, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateEosCode() {
        const value: EosCode = {
            ...this.eosCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEosCode() {
        const tag: EosCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.eosCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({eosCode: this.eosCode});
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
