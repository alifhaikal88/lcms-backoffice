import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccountJournal} from '@app/shared/models/contributor-account-journal.model';
import {ContributorAccountJournalEntry} from '@app/shared/models/contributor-account-journal-entry.model';

@Component({
    selector: 'lcms-contributor-account-journal-entry-editor-dialog',
    templateUrl: './contributor-account-journal-entry-editor.dialog.html'
})

export class ContributorAccountJournalEntryEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccountJournal!: ContributorAccountJournal;
    @Input() contributorAccountJournalEntry!: ContributorAccountJournalEntry | null;
    @Output() onSave: EventEmitter<ContributorAccountJournalEntry> = new EventEmitter<ContributorAccountJournalEntry>();
    @Output() onUpdate: EventEmitter<ContributorAccountJournalEntry> = new EventEmitter<ContributorAccountJournalEntry>();
    @Output() onDelete: EventEmitter<ContributorAccountJournalEntry> = new EventEmitter<ContributorAccountJournalEntry>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            account: [null, Validators.required],
            accountAllocation: [null, Validators.required],
            contributionCode: [null, Validators.required],
            employeeAmount: [0.00, Validators.required],
            employerAmount: [0.00, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateEntry() {
        const value: ContributorAccountJournalEntry = {
            ...this.contributorAccountJournalEntry,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEntry() {
        const obj: ContributorAccountJournalEntry = {
            ...this.editorForm.value
        };
        this.onSave.emit(obj);
        this.hide();
    }

    show() {
        this.isEdit = this.contributorAccountJournalEntry != null;
        if (this.isEdit) {
            if (this.contributorAccountJournalEntry) {
                this.editorForm.patchValue(this.contributorAccountJournalEntry);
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
        this.onSave.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onDelete.unsubscribe();
    }
}
