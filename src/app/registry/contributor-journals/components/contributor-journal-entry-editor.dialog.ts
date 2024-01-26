import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorJournal} from '@app/shared/models/contributor-journal.model';
import {ContributorJournalEntry} from '@app/shared/models/contributor-journal-entry.model';

@Component({
    selector: 'lcms-contributor-journal-entry-editor-dialog',
    templateUrl: './contributor-journal-entry-editor.dialog.html'
})

export class ContributorJournalEntryEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorJournal!: ContributorJournal;
    @Input() contributorJournalEntry!: ContributorJournalEntry | null;
    @Output() add: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() update: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() delete: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            debit: [null, Validators.required],
            credit: [null, Validators.required],
            contributionCode: [0.00, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateEntry() {
        const value: ContributorJournalEntry = {
            ...this.contributorJournalEntry,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    addEntry() {
        const tag: ContributorJournalEntry = {
            ...this.editorForm.value
        };
        this.add.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.contributorJournalEntry != null;
        if (this.isEdit) {
            if (this.contributorJournalEntry) {
                this.editorForm.patchValue(this.contributorJournalEntry);
            } else {
                this.editorForm.reset();
            }
        }
    }

    hide() {
        this.editorForm.reset();
        this.editorForm.patchValue({
            part: null,
            store: null,
            quantity: 0.00,
        });
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.add.unsubscribe();
        this.update.unsubscribe();
        this.delete.unsubscribe();
    }
}
