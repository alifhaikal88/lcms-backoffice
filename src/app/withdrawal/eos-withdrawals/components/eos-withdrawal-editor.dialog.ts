import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EosWithdrawal} from "@app/shared/models/eos-withdrawal.model";

@Component({
    selector: 'lcms-eos-withdrawal-editor-dialog',
    templateUrl: './eos-withdrawal-editor.dialog.html'
})

export class EosWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() eosWithdrawal!: EosWithdrawal | null;
    @Output() update: EventEmitter<EosWithdrawal> = new EventEmitter<EosWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            eos: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: EosWithdrawal = {
            ...this.eosWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.eosWithdrawal) {
            this.editorForm.patchValue(this.eosWithdrawal);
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
