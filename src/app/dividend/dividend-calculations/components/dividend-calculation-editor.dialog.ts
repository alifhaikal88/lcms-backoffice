import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DividendCalculation} from "@app/shared/models/dividend-calculation.model";

@Component({
    selector: 'lcms-dividend-calculation-editor-dialog',
    templateUrl: './dividend-calculation-editor.dialog.html'
})

export class DividendCalculationEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dividendCalculation!: DividendCalculation | null;

    @Output() update: EventEmitter<DividendCalculation> = new EventEmitter<DividendCalculation>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: DividendCalculation = {
            ...this.dividendCalculation,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.dividendCalculation) {
            this.editorForm.patchValue(this.dividendCalculation);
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
