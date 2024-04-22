import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UserOnboardingApplication} from "@app/shared/models/user-onboarding-application.model";

@Component({
    selector: 'lcms-user-onboarding-application-editor-dialog',
    templateUrl: './user-onboarding-application-editor.dialog.html'
})

export class UserOnboardingApplicationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() userOnboardingApplication!: UserOnboardingApplication | null;

    @Output() update: EventEmitter<UserOnboardingApplication> = new EventEmitter<UserOnboardingApplication>();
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
        const value: UserOnboardingApplication = {
            ...this.userOnboardingApplication,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.userOnboardingApplication) {
            this.editorForm.patchValue(this.userOnboardingApplication);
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
