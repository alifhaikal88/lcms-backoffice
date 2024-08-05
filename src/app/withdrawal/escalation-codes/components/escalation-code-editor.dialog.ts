import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EscalationCode} from "@app/shared/models/escalation-code.model";

@Component({
    selector: 'lcms-escalation-code-editor-dialog',
    templateUrl: './escalation-code-editor.dialog.html'
})

export class EscalationCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() escalationCode: EscalationCode | null = null;
    @Output() onSave: EventEmitter<EscalationCode> = new EventEmitter<EscalationCode>();
    @Output() onUpdate: EventEmitter<EscalationCode> = new EventEmitter<EscalationCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateEscalationCode() {
        const value: EscalationCode = {
            ...this.escalationCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEscalationCode() {
        const tag: EscalationCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.escalationCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.escalationCode);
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
