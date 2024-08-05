import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Department} from "@app/shared/models/department.model";

@Component({
    selector: 'lcms-department-editor-dialog',
    templateUrl: './department-editor.dialog.html'
})

export class DepartmentEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() department!: Department;
    @Output() onSave: EventEmitter<Department> = new EventEmitter<Department>();
    @Output() onUpdate: EventEmitter<Department> = new EventEmitter<Department>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateDepartment() {
        const value: Department = {
            ...this.department,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addDepartment() {
        const tag: Department = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.department != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.department);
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
