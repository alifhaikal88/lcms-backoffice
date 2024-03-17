import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalAmendment} from "@app/shared/models/withdrawal-amendment.model";

@Component({
    selector: 'lcms-withdrawal-amendment-editor-dialog',
    templateUrl: './withdrawal-amendment-editor.dialog.html'
})

export class WithdrawalAmendmentEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() withdrawalAmendment!: WithdrawalAmendment | null;

    @Output() update: EventEmitter<WithdrawalAmendment> = new EventEmitter<WithdrawalAmendment>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: WithdrawalAmendment = {
            ...this.withdrawalAmendment,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.withdrawalAmendment) {
            this.editorForm.patchValue(this.withdrawalAmendment);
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
