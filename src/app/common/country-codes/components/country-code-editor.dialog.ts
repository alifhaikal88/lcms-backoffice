import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {CountryCode} from "@app/shared/models/country-code.model";

@Component({
    selector: 'lcms-country-code-editor-dialog',
    templateUrl: './country-code-editor.dialog.html'
})

export class CountryCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() countryCode: CountryCode | null = null;
    @Output() onSave: EventEmitter<CountryCode> = new EventEmitter<CountryCode>();
    @Output() onUpdate: EventEmitter<CountryCode> = new EventEmitter<CountryCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateCountryCode() {
        const value: CountryCode = {
            ...this.countryCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addCountryCode() {
        const tag: CountryCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.countryCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.countryCode);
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
