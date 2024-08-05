import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {EligibilityCode} from "@app/shared/models/eligibility-code.model";

@Component({
    selector: 'lcms-eligibility-code-editor-dialog',
    templateUrl: './eligibility-code-editor.dialog.html'
})

export class EligibilityCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() eligibilityCode: EligibilityCode | null = null;
    @Output() onSave: EventEmitter<EligibilityCode> = new EventEmitter<EligibilityCode>();
    @Output() onUpdate: EventEmitter<EligibilityCode> = new EventEmitter<EligibilityCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateEligibilityCode() {
        const value: EligibilityCode = {
            ...this.eligibilityCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEligibilityCode() {
        const tag: EligibilityCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.eligibilityCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.eligibilityCode);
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
