import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Module} from "@app/shared/models/module.model";

@Component({
    selector: 'lcms-module-editor-dialog',
    templateUrl: './module-editor.dialog.html'
})

export class ModuleEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() module!: Module;
    @Output() onSave: EventEmitter<Module> = new EventEmitter<Module>();
    @Output() onUpdate: EventEmitter<Module> = new EventEmitter<Module>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateModule() {
        const value: Module = {
            ...this.module,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addModule() {
        const tag: Module = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.module != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.module);
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onSave.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
