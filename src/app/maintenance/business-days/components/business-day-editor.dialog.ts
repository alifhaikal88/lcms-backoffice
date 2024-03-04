import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {BusinessDay} from "@app/shared/models/business-day.model";

@Component({
    selector: 'lcms-business-day-editor-dialog',
    templateUrl: './business-day-editor.dialog.html'
})

export class BusinessDayEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() businessDay!: BusinessDay;
    @Output() onUpdate: EventEmitter<BusinessDay> = new EventEmitter<BusinessDay>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            dayType: [null, Validators.required],
            description: [null, Validators.required],
            remarks: [null]
        });
    }

    ngOnInit() {
    }

    updateBusinessDay() {
        const value: BusinessDay = {
            ...this.businessDay,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    show() {
        this.editorForm.patchValue(this.businessDay);
    }

    hide() {
        this.onClose.emit(false);
        this.editorForm.reset();
    }

    ngOnDestroy() {
        this.onUpdate.unsubscribe();
        this.onClose.unsubscribe();
    }
}
