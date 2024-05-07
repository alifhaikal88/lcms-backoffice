import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DividendCalculation} from "@app/shared/models/dividend-calculation.model";
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";

@Component({
    selector: 'lcms-dividend-calculation-option-editor-dialog',
    templateUrl: './dividend-calculation-option-editor.dialog.html'
})

export class DividendCalculationOptionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dividendCalculation!: DividendCalculation;
    @Input() dividendCalculationOption!: DividendCalculationOption | null;
    @Output() onAdd: EventEmitter<DividendCalculationOption> = new EventEmitter<DividendCalculationOption>();
    @Output() onUpdate: EventEmitter<DividendCalculationOption> = new EventEmitter<DividendCalculationOption>();
    @Output() onDelete: EventEmitter<DividendCalculationOption> = new EventEmitter<DividendCalculationOption>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            dividendRate: [null, Validators.required],
            dividendApplied: [null, Validators.required],
            bonusRate: [null, Validators.required],
            bonusApplied: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateOption() {
        const value: DividendCalculationOption = {
            ...this.dividendCalculationOption,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addOption() {
        const tag: DividendCalculationOption = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.dividendCalculationOption != null;
        if (this.isEdit) {
            if (this.dividendCalculationOption) {
                this.editorForm.patchValue(this.dividendCalculationOption);
            } else {
                this.editorForm.reset();
            }
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            dividendRate: 0.00,
            dividendApplied: 100.00,
            bonusRate: 0.00,
            bonusApplied: 100.00,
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
