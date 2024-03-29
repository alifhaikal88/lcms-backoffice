import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {FiftyWithdrawal} from "@app/shared/models/fifty-withdrawal.model";

@Component({
    selector: 'lcms-fifty-withdrawal-editor-dialog',
    templateUrl: './fifty-withdrawal-editor.dialog.html'
})

export class FiftyWithdrawalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() fiftyWithdrawal!: FiftyWithdrawal | null;
    @Output() update: EventEmitter<FiftyWithdrawal> = new EventEmitter<FiftyWithdrawal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            fifty: [null, Validators.required]
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: FiftyWithdrawal = {
            ...this.fiftyWithdrawal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.fiftyWithdrawal) {
            this.editorForm.patchValue(this.fiftyWithdrawal);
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
