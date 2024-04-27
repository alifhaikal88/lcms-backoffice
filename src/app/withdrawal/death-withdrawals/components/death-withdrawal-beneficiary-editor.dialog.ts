import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DeathWithdrawal} from "@app/shared/models/death-withdrawal.model";
import {DeathWithdrawalBeneficiary} from "@app/shared/models/death-withdrawal-beneficiary.model";

@Component({
    selector: 'lcms-death-withdrawal-beneficiary-editor-dialog',
    templateUrl: './death-withdrawal-beneficiary-editor.dialog.html'
})

export class DeathWithdrawalBeneficiaryEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() deathWithdrawal!: DeathWithdrawal;
    @Input() deathWithdrawalBeneficiary!: DeathWithdrawalBeneficiary | null;
    @Output() onAdd: EventEmitter<DeathWithdrawalBeneficiary> = new EventEmitter<DeathWithdrawalBeneficiary>();
    @Output() onUpdate: EventEmitter<DeathWithdrawalBeneficiary> = new EventEmitter<DeathWithdrawalBeneficiary>();
    @Output() onDelete: EventEmitter<DeathWithdrawalBeneficiary> = new EventEmitter<DeathWithdrawalBeneficiary>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            name: [null, Validators.required],
            identityNo: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateBeneficiary() {
        const value: DeathWithdrawalBeneficiary = {
            ...this.deathWithdrawalBeneficiary,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addBeneficiary() {
        const tag: DeathWithdrawalBeneficiary = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.deathWithdrawalBeneficiary != null;
        if (this.isEdit) {
            if (this.deathWithdrawalBeneficiary) {
                this.editorForm.patchValue(this.deathWithdrawalBeneficiary);
            } else {
                this.editorForm.reset();
            }
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            part: null,
            store: null,
            quantity: 0.00,
        });
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onDelete.unsubscribe();
    }
}
