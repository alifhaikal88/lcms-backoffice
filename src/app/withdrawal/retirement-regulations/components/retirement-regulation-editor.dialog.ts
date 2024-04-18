import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {RetirementRegulation} from "@app/shared/models/retirement-regulation.model";

@Component({
    selector: 'lcms-retirement-regulation-editor-dialog',
    templateUrl: './retirement-regulation-editor.dialog.html'
})

export class RetirementRegulationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() retirementRegulation: RetirementRegulation | null = null;
    @Output() onAdd: EventEmitter<RetirementRegulation> = new EventEmitter<RetirementRegulation>();
    @Output() onUpdate: EventEmitter<RetirementRegulation> = new EventEmitter<RetirementRegulation>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateretirementRegulation() {
        const value: RetirementRegulation = {
            ...this.retirementRegulation,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addretirementRegulation() {
        const tag: RetirementRegulation = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.retirementRegulation != null;
        if (this.isEdit) {
            this.editorForm.patchValue({retirementRegulation: this.retirementRegulation}); // todo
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
