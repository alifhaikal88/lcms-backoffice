import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {YearlyClosing} from "@app/shared/models/yearly-closing.model";

@Component({
    selector: 'lcms-yearly-closing-editor-dialog',
    templateUrl: './yearly-closing-editor.dialog.html'
})

export class YearlyClosingEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() yearlyClosing!: YearlyClosing | null;

    @Output() update: EventEmitter<YearlyClosing> = new EventEmitter<YearlyClosing>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: YearlyClosing = {
            ...this.yearlyClosing,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.yearlyClosing) {
            this.editorForm.patchValue(this.yearlyClosing);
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
