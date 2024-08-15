import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

@Component({
    selector: 'lcms-contributor-account-remarks-editor-dialog',
    templateUrl: './contributor-account-remarks-editor.dialog.ts'
})

export class ContributorAccountRemarksEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccount!: ContributorAccount | null;
    @Output() onRevise: EventEmitter<ContributorAccount> = new EventEmitter<ContributorAccount>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            remarks: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorAccount = {
            ...this.contributorAccount,
            ...this.editorForm.value
        };
        this.onRevise.emit(value);
        this.hide();
    }

    show() {
        if (this.contributorAccount) {
            this.editorForm.patchValue(this.contributorAccount);
        } else {
            this.editorForm.reset();
        }
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onRevise.unsubscribe();
    }
}
