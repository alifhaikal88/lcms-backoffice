import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {SequenceGenerator} from "@app/shared/models/sequence-generator.model";

@Component({
    selector: 'lcms-sequence-generator-editor-dialog',
    templateUrl: './sequence-generator-editor.dialog.html'
})

export class SequenceGeneratorEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() sequenceGenerator!: SequenceGenerator;
    @Output() onSave: EventEmitter<SequenceGenerator> = new EventEmitter<SequenceGenerator>();
    @Output() onUpdate: EventEmitter<SequenceGenerator> = new EventEmitter<SequenceGenerator>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required],
            currentValue: [1, Validators.required],
            incrementValue: [1, Validators.required],
            sequenceFormat: ['', Validators.required],
            prefix: ['', Validators.required],
        });
    }

    ngOnInit() {
    }

    updateSequenceGenerator() {
        const value: SequenceGenerator = {
            ...this.sequenceGenerator,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addSequenceGenerator() {
        const tag: SequenceGenerator = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.sequenceGenerator != null;
        if (this.isEdit) {
            this.editorForm.patchValue(this.sequenceGenerator);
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
