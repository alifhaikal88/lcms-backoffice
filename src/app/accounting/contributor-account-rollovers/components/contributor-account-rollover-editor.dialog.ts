import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccountRollover} from "@app/shared/models/contributor-account-rollover.model";

@Component({
    selector: 'lcms-contributor-account-rollover-editor-dialog',
    templateUrl: './contributor-account-rollover-editor.dialog.html'
})

export class ContributorAccountRolloverEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccountRollover!: ContributorAccountRollover | null;

    @Output() onUpdate: EventEmitter<ContributorAccountRollover> = new EventEmitter<ContributorAccountRollover>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorAccountRollover = {
            ...this.contributorAccountRollover,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    show() {
        if (this.contributorAccountRollover) {
            this.editorForm.patchValue(this.contributorAccountRollover);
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
        this.onUpdate.unsubscribe();
    }
}
