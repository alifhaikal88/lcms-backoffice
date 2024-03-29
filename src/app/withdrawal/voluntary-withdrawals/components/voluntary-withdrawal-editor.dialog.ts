import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {VoluntaryWithdrawal} from "@app/shared/models/voluntary-withdrawal.model";

@Component({
    selector: 'lcms-voluntary-withdrawal-editor-dialog',
    templateUrl: './voluntary-withdrawal-editor.dialog.html'
})

export class VoluntaryWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() voluntaryWithdrawal!: VoluntaryWithdrawal | null;
    @Output() update: EventEmitter<VoluntaryWithdrawal> = new EventEmitter<VoluntaryWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            voluntary: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: VoluntaryWithdrawal = {
            ...this.voluntaryWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.voluntaryWithdrawal) {
            this.editorForm.patchValue(this.voluntaryWithdrawal);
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
