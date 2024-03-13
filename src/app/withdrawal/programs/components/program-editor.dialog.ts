import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Program} from "@app/shared/models/program.model";

@Component({
    selector: 'lcms-program-editor-dialog',
    templateUrl: './program-editor.dialog.html'
})

export class ProgramEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() Program: Program;
    @Output() update: EventEmitter<Program> = new EventEmitter<Program>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: Program = {
            ...this.Program,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.Program);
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
