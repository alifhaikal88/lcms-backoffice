import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {HousingWithdrawal} from "@app/shared/models/housing-withdrawal.model";

@Component({
    selector: 'lcms-housing-withdrawal-editor-dialog',
    templateUrl: './housing-withdrawal-editor.dialog.html'
})

export class HousingWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() housingWithdrawal!: HousingWithdrawal | null;
    @Output() update: EventEmitter<HousingWithdrawal> = new EventEmitter<HousingWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            housing: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: HousingWithdrawal = {
            ...this.housingWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.housingWithdrawal) {
            this.editorForm.patchValue(this.housingWithdrawal);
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
