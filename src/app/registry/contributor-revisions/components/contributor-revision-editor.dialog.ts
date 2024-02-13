import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorRevision} from "@app/shared/models/contributor-revision.model";

@Component({
    selector: 'lcms-contributor-revision-editor-dialog',
    templateUrl: './contributor-revision-editor.dialog.html'
})

export class ContributorRevisionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorRevision!: ContributorRevision | null;

    @Output() onUpdate: EventEmitter<ContributorRevision> = new EventEmitter<ContributorRevision>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorRevision = {
            ...this.contributorRevision,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    show() {
        if (this.contributorRevision) {
            this.editorForm.patchValue(this.contributorRevision);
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
