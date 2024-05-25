import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {GazetteDeclaration} from "@app/shared/models/gazette-declaration.model";

@Component({
    selector: 'lcms-gazette-declaration-editor-dialog',
    templateUrl: './gazette-declaration-editor.dialog.html'
})

export class GazetteDeclarationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() gazetteDeclaration!: GazetteDeclaration | null;

    @Output() update: EventEmitter<GazetteDeclaration> = new EventEmitter<GazetteDeclaration>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: GazetteDeclaration = {
            ...this.gazetteDeclaration,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.gazetteDeclaration) {
            this.editorForm.patchValue(this.gazetteDeclaration);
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
