import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccountJournal} from "@app/shared/models/contributor-account-journal.model";

@Component({
    selector: 'lcms-contributor-account-journal-editor-dialog',
    templateUrl: './contributor-account-journal-editor.dialog.html'
})

export class ContributorAccountJournalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild("dlg", {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccountJournal!: ContributorAccountJournal | null;

    @Output() update: EventEmitter<ContributorAccountJournal> = new EventEmitter<ContributorAccountJournal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    doUpdate() {
        const value: ContributorAccountJournal = {
            ...this.contributorAccountJournal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        if (this.contributorAccountJournal) {
            this.editorForm.patchValue(this.contributorAccountJournal);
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
