import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {AccountCode} from "@app/shared/models/account-code.model";

@Component({
    selector: 'lcms-account-code-editor-dialog',
    templateUrl: './account-code-editor.dialog.html'
})

export class AccountCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() accountCode: AccountCode | null = null;
    @Output() onSave: EventEmitter<AccountCode> = new EventEmitter<AccountCode>();
    @Output() onUpdate: EventEmitter<AccountCode> = new EventEmitter<AccountCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateAccountCode() {
        const value: AccountCode = {
            ...this.accountCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addAccountCode() {
        const code: AccountCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(code);
        this.hide();
    }

    show() {
        this.isEdit = this.accountCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.accountCode);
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
