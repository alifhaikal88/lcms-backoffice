import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {BusinessYear} from "@app/shared/models/business-year.model";

@Component({
    selector: 'lcms-business-year-editor-dialog',
    templateUrl: './business-year-editor.dialog.html'
})

export class BusinessYearEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() businessYear: BusinessYear | null = null;
    @Output() onAdd: EventEmitter<BusinessYear> = new EventEmitter<BusinessYear>();
    @Output() onUpdate: EventEmitter<BusinessYear> = new EventEmitter<BusinessYear>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateBusinessYear() {
        const value: BusinessYear = {
            ...this.businessYear,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addBusinessYear() {
        const tag: BusinessYear = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.businessYear != null;
        if (this.isEdit) {
            this.editorForm.patchValue({businessYear: this.businessYear}); // todo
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
