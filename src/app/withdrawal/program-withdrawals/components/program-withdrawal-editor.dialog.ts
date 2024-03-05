import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";

@Component({
    selector: 'lcms-program-withdrawal-editor-dialog',
    templateUrl: './program-withdrawal-editor.dialog.html'
})

export class ProgramWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() programWithdrawal!: ProgramWithdrawal | null;
    @Output() update: EventEmitter<ProgramWithdrawal> = new EventEmitter<ProgramWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            program: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ProgramWithdrawal = {
            ...this.programWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.programWithdrawal) {
            this.editorForm.patchValue(this.programWithdrawal);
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
