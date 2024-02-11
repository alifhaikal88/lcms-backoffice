import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Day} from "@app/shared/models/day.model";

@Component({
    selector: 'lcms-day-editor-dialog',
    templateUrl: './day-editor.dialog.html'
})

export class DayEditorDialog implements OnInit, OnDestroy {
    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() day!: Day;
    @Output() onUpdate: EventEmitter<Day> = new EventEmitter<Day>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            dayType: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateDay() {
        const value: Day = {
            ...this.day,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addDay() {
        const tag: Day = {
            ...this.editorForm.value
        };
        this.hide();
    }

    show() {
        this.isEdit = this.day != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.day);
        }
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
