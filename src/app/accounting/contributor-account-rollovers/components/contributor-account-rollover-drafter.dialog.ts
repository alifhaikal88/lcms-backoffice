import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {
    ContributorAccountRolloverTaskStarter
} from "@app/shared/models/contributor-account-rollover-task-starter.model";

@Component({
    selector: 'lcms-contribution-account-rollover-drafter-dialog',
    templateUrl: './contributor-account-rollover-drafter.dialog.html'
})

export class ContributorAccountRolloverDrafterDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Output() onDraft: EventEmitter<ContributorAccountRolloverTaskStarter> = new EventEmitter<ContributorAccountRolloverTaskStarter>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            rolloverCategory: [null, Validators.required],
        });
    }

    doDraft() {
        const value: ContributorAccountRolloverTaskStarter = {
            ...this.editorForm.value
        };
        this.onDraft.emit(value);
        this.hide();
    }


    show() {
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onDraft.unsubscribe();
    }
}
