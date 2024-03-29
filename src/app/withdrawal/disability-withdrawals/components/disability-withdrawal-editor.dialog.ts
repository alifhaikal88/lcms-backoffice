import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DisabilityWithdrawal} from "@app/shared/models/disability-withdrawal.model";

@Component({
    selector: 'lcms-disability-withdrawal-editor-dialog',
    templateUrl: './disability-withdrawal-editor.dialog.html'
})

export class DisabilityWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() disabilityWithdrawal!: DisabilityWithdrawal | null;
    @Output() update: EventEmitter<DisabilityWithdrawal> = new EventEmitter<DisabilityWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            disability: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: DisabilityWithdrawal = {
            ...this.disabilityWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.disabilityWithdrawal) {
            this.editorForm.patchValue(this.disabilityWithdrawal);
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
