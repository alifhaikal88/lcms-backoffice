import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {SectionCode} from "@app/shared/models/section-code.model";

@Component({
    selector: 'lcms-section-code-editor-dialog',
    templateUrl: './section-code-editor.dialog.html'
})

export class SectionCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() sectionCode: SectionCode | null = null;
    @Output() onSave: EventEmitter<SectionCode> = new EventEmitter<SectionCode>();
    @Output() onUpdate: EventEmitter<SectionCode> = new EventEmitter<SectionCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateSectionCode() {
        const value: SectionCode = {
            ...this.sectionCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addSectionCode() {
        const tag: SectionCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.sectionCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({sectionCode: this.sectionCode}); // todo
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
