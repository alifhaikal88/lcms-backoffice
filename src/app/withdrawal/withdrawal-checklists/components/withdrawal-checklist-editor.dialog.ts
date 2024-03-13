import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalChecklist} from "@app/shared/models/withdrawal-checklist.model";

@Component({
    selector: 'lcms-withdrawalChecklist-editor-dialog',
    templateUrl: './withdrawal-checklist-editor.dialog.html'
})

export class WithdrawalChecklistEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() WithdrawalChecklist: WithdrawalChecklist;
    @Output() update: EventEmitter<WithdrawalChecklist> = new EventEmitter<WithdrawalChecklist>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: WithdrawalChecklist = {
            ...this.WithdrawalChecklist,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }


    show() {
        this.editorForm.patchValue(this.WithdrawalChecklist);
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.update.unsubscribe();
    }
}
