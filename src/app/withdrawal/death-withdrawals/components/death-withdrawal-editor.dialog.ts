import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DeathWithdrawal} from "@app/shared/models/death-withdrawal.model";

@Component({
    selector: 'lcms-death-withdrawal-editor-dialog',
    templateUrl: './death-withdrawal-editor.dialog.html'
})

export class DeathWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() deathWithdrawal!: DeathWithdrawal | null;
    @Output() update: EventEmitter<DeathWithdrawal> = new EventEmitter<DeathWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            death: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: DeathWithdrawal = {
            ...this.deathWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.deathWithdrawal) {
            this.editorForm.patchValue(this.deathWithdrawal);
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
