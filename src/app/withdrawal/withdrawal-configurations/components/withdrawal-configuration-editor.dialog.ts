import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalConfiguration} from "@app/shared/models/withdrawal-configuration.model";

@Component({
    selector: 'lcms-withdrawal-configuration-editor-dialog',
    templateUrl: './withdrawal-configuration-editor.dialog.html'
})

export class WithdrawalConfigurationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() configuration!: WithdrawalConfiguration;
    @Output() onSave: EventEmitter<WithdrawalConfiguration> = new EventEmitter<WithdrawalConfiguration>();
    @Output() onUpdate: EventEmitter<WithdrawalConfiguration> = new EventEmitter<WithdrawalConfiguration>();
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
        const value: WithdrawalConfiguration = {
            ...this.configuration,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addConfiguration() {
        const tag: WithdrawalConfiguration = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.configuration != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.configuration);
        } else {
            this.editorForm.reset();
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
