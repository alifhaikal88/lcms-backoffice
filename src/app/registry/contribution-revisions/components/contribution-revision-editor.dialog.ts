import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionRevision} from "@app/shared/models/contribution-revision.model";

@Component({
    selector: 'lcms-contribution-revision-editor-dialog',
    templateUrl: './contribution-revision-editor.dialog.html'
})

export class ContributionRevisionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributionRevision!: ContributionRevision | null;

    @Output() onUpdate: EventEmitter<ContributionRevision> = new EventEmitter<ContributionRevision>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributionRevision = {
            ...this.contributionRevision,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    show() {
        if (this.contributionRevision) {
            this.editorForm.patchValue(this.contributionRevision);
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
