import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {UniversityCode} from "@app/shared/models/university-code.model";

@Component({
    selector: 'lcms-university-code-editor-dialog',
    templateUrl: './university-code-editor.dialog.html'
})

export class UniversityCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() universityCode: UniversityCode | null = null;
    @Output() onSave: EventEmitter<UniversityCode> = new EventEmitter<UniversityCode>();
    @Output() onUpdate: EventEmitter<UniversityCode> = new EventEmitter<UniversityCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateUniversityCode() {
        const value: UniversityCode = {
            ...this.universityCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addUniversityCode() {
        const tag: UniversityCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.universityCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.universityCode);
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
