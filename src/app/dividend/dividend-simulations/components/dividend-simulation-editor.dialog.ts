import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DividendSimulation} from "@app/shared/models/dividend-simulation.model";

@Component({
    selector: 'lcms-dividend-simulation-editor-dialog',
    templateUrl: './dividend-simulation-editor.dialog.html'
})

export class DividendSimulationEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dividendSimulation!: DividendSimulation | null;

    @Output() update: EventEmitter<DividendSimulation> = new EventEmitter<DividendSimulation>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: DividendSimulation = {
            ...this.dividendSimulation,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.dividendSimulation) {
            this.editorForm.patchValue(this.dividendSimulation);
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
