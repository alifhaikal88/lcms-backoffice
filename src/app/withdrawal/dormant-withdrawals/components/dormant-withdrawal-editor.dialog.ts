import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {DormantWithdrawal} from "@app/shared/models/dormant-withdrawal.model";

@Component({
    selector: 'lcms-dormant-withdrawal-editor-dialog',
    templateUrl: './dormant-withdrawal-editor.dialog.html'
})

export class DormantWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() dormantWithdrawal!: DormantWithdrawal | null;
    @Output() update: EventEmitter<DormantWithdrawal> = new EventEmitter<DormantWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            dormant: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: DormantWithdrawal = {
            ...this.dormantWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.dormantWithdrawal) {
            this.editorForm.patchValue(this.dormantWithdrawal);
        } else {
            this.editorForm.reset();
        }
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
