import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {WithdrawalCancellation} from "@app/shared/models/withdrawal-cancellation.model";

@Component({
    selector: 'lcms-withdrawal-cancellation-editor-dialog',
    templateUrl: './withdrawal-cancellation-editor.dialog.html'
})

export class WithdrawalCancellationEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() withdrawalCancellation!: WithdrawalCancellation | null;

    @Output() update: EventEmitter<WithdrawalCancellation> = new EventEmitter<WithdrawalCancellation>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: WithdrawalCancellation = {
            ...this.withdrawalCancellation,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.withdrawalCancellation) {
            this.editorForm.patchValue(this.withdrawalCancellation);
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
