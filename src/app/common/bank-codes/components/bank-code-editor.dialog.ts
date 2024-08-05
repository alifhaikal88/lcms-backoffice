import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {BankCode} from "@app/shared/models/bank-code.model";

@Component({
    selector: 'lcms-bank-code-editor-dialog',
    templateUrl: './bank-code-editor.dialog.html'
})

export class BankCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() bankCode: BankCode | null = null;
    @Output() onSave: EventEmitter<BankCode> = new EventEmitter<BankCode>();
    @Output() onUpdate: EventEmitter<BankCode> = new EventEmitter<BankCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateBankCode() {
        const value: BankCode = {
            ...this.bankCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addBankCode() {
        const tag: BankCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.bankCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.bankCode);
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
