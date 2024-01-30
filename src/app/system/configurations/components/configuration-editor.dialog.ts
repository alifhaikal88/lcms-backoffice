import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Configuration} from "@app/shared/models/configuration.model";

@Component({
    selector: 'lcms-configuration-editor-dialog',
    templateUrl: './configuration-editor.dialog.html'
})

export class ConfigurationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() configuration!: Configuration;
    @Output() onAdd: EventEmitter<Configuration> = new EventEmitter<Configuration>();
    @Output() onUpdate: EventEmitter<Configuration> = new EventEmitter<Configuration>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateConfiguration() {
        const value: Configuration = {
            ...this.configuration,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addConfiguration() {
        const tag: Configuration = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.configuration != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.configuration);
        }
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
