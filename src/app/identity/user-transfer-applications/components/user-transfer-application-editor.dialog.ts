import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UserTransferApplication} from "@app/shared/models/user-transfer-application.model";

@Component({
    selector: 'lcms-user-transfer-application-editor-dialog',
    templateUrl: './user-transfer-application-editor.dialog.html'
})

export class UserTransferApplicationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() userTransferApplication!: UserTransferApplication | null;

    @Output() update: EventEmitter<UserTransferApplication> = new EventEmitter<UserTransferApplication>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            name: [null, Validators.required],
            email: [null, Validators.required],
            department: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: UserTransferApplication = {
            ...this.userTransferApplication,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.userTransferApplication) {
            this.editorForm.patchValue(this.userTransferApplication);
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
        this.update.unsubscribe();
    }
}
