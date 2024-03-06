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
    @Output() onAdd: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() onUpdate: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() onDelete: EventEmitter<ContributorJournalEntry> = new EventEmitter<ContributorJournalEntry>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            account: [null, Validators.required],
            accountAllocation: [null, Validators.required],
            contributionCode: [null, Validators.required],
            employeeAmount: [null, Validators.required],
            employerAmount: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateEntry() {
        const value: ContributorJournalEntry = {
            ...this.contributorJournalEntry,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addEntry() {
        const tag: ContributorJournalEntry = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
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
        this.onAdd.unsubscribe();
        this.onUpdate.unsubscribe();
        this.onDelete.unsubscribe();
    }
}
