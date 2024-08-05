import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DormantCode} from "@app/shared/models/dormant-code.model";

@Component({
    selector: 'lcms-dormant-code-editor-dialog',
    templateUrl: './dormant-code-editor.dialog.html'
})

export class DormantCodeEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dormantCode: DormantCode | null = null;
    @Output() onSave: EventEmitter<DormantCode> = new EventEmitter<DormantCode>();
    @Output() onUpdate: EventEmitter<DormantCode> = new EventEmitter<DormantCode>();
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            code: [null, Validators.required],
            description: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    updateDormantCode() {
        const value: DormantCode = {
            ...this.dormantCode,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addDormantCode() {
        const tag: DormantCode = {
            ...this.editorForm.value
        };
        this.onSave.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.dormantCode != null;
        if (this.isEdit) {
            this.editorForm.patchValue({dormantCode: this.dormantCode}); // todo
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
