import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {MonthlyClosing} from "@app/shared/models/monthly-closing.model";

@Component({
    selector: 'lcms-monthly-closing-editor-dialog',
    templateUrl: './monthly-closing-editor.dialog.html'
})

export class MonthlyClosingEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() monthlyClosing!: MonthlyClosing | null;

    @Output() update: EventEmitter<MonthlyClosing> = new EventEmitter<MonthlyClosing>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: MonthlyClosing = {
            ...this.monthlyClosing,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.monthlyClosing) {
            this.editorForm.patchValue(this.monthlyClosing);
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
