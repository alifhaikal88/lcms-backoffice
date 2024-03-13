import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EducationWithdrawal} from "@app/shared/models/education-withdrawal.model";

@Component({
    selector: 'lcms-education-withdrawal-editor-dialog',
    templateUrl: './education-withdrawal-editor.dialog.html'
})

export class EducationWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() educationWithdrawal!: EducationWithdrawal | null;
    @Output() update: EventEmitter<EducationWithdrawal> = new EventEmitter<EducationWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            education: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: EducationWithdrawal = {
            ...this.educationWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.educationWithdrawal) {
            this.editorForm.patchValue(this.educationWithdrawal);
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
