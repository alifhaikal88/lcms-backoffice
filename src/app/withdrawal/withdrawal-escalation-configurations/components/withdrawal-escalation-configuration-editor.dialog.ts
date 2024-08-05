import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalEscalationConfiguration} from "@app/shared/models/withdrawal-escalation-configuration.model";

@Component({
    selector: 'lcms-withdrawal-escalation-configuration-editor-dialog',
    templateUrl: './withdrawal-escalation-configuration-editor.dialog.html'
})

export class WithdrawalEscalationConfigurationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() configuration!: WithdrawalEscalationConfiguration;
    @Output() onSave: EventEmitter<WithdrawalEscalationConfiguration> = new EventEmitter<WithdrawalEscalationConfiguration>();
    @Output() onUpdate: EventEmitter<WithdrawalEscalationConfiguration> = new EventEmitter<WithdrawalEscalationConfiguration>();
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
        const value: WithdrawalEscalationConfiguration = {
            ...this.configuration,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addConfiguration() {
        const tag: WithdrawalEscalationConfiguration = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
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
        this.onSave.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
