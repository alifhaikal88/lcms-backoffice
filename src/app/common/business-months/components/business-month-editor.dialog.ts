import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {BusinessMonth} from "@app/shared/models/business-month.model";

@Component({
    selector: 'lcms-business-month-editor-dialog',
    templateUrl: './business-month-editor.dialog.html'
})

export class BusinessMonthEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() businessMonth: BusinessMonth | null = null;
    @Output() onAdd: EventEmitter<BusinessMonth> = new EventEmitter<BusinessMonth>();
    @Output() onUpdate: EventEmitter<BusinessMonth> = new EventEmitter<BusinessMonth>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateBusinessMonth() {
        const value: BusinessMonth = {
            ...this.businessMonth,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addBusinessMonth() {
        const tag: BusinessMonth = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.businessMonth != null;
        if (this.isEdit) {
            this.editorForm.patchValue({businessMonth: this.businessMonth}); // todo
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
