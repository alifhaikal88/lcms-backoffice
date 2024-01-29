import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UserApplication} from "@app/shared/models/user-application.model";

@Component({
    selector: 'lcms-user-application-editor-dialog',
    templateUrl: './user-application-editor.dialog.html'
})

export class UserApplicationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() userApplication!: UserApplication | null;

    @Output() update: EventEmitter<UserApplication> = new EventEmitter<UserApplication>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            name: [null, Validators.required],
            email: [null, Validators.required],
            department: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: UserApplication = {
            ...this.userApplication,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.userApplication) {
            this.editorForm.patchValue(this.userApplication);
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
