import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {HajjWithdrawal} from "@app/shared/models/hajj-withdrawal.model";

@Component({
    selector: 'lcms-hajj-withdrawal-editor-dialog',
    templateUrl: './hajj-withdrawal-editor.dialog.html'
})

export class HajjWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() hajjWithdrawal!: HajjWithdrawal | null;
    @Output() update: EventEmitter<HajjWithdrawal> = new EventEmitter<HajjWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            hajj: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: HajjWithdrawal = {
            ...this.hajjWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.hajjWithdrawal) {
            this.editorForm.patchValue(this.hajjWithdrawal);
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
