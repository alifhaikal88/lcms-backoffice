import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccountJournal} from '@app/shared/models/contributor-account-journal.model';
import {ContributorAccountJournalTransaction} from '@app/shared/models/contributor-account-journal-transaction.model';

@Component({
    selector: 'lcms-contributor-account-journal-transaction-editor-dialog',
    templateUrl: './contributor-account-journal-transaction-editor.dialog.html'
})

export class ContributorAccountJournalTransactionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccountJournal!: ContributorAccountJournal;
    @Input() contributorAccountJournalTransaction!: ContributorAccountJournalTransaction | null;
    @Output() onAdd: EventEmitter<ContributorAccountJournalTransaction> = new EventEmitter<ContributorAccountJournalTransaction>();
    @Output() onUpdate: EventEmitter<ContributorAccountJournalTransaction> = new EventEmitter<ContributorAccountJournalTransaction>();
    @Output() onDelete: EventEmitter<ContributorAccountJournalTransaction> = new EventEmitter<ContributorAccountJournalTransaction>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
        this.editorForm = this.fb.group({
            accountCode: [null, Validators.required],
            debit: [null, Validators.required],
            credit: [null, Validators.required],
        });
    }

    ngOnInit() {
    }

    updateTransaction() {
        const value: ContributorAccountJournalTransaction = {
            ...this.contributorAccountJournalTransaction,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addTransaction() {
        const tag: ContributorAccountJournalTransaction = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.contributorAccountJournalTransaction != null;
        if (this.isEdit) {
            if (this.contributorAccountJournalTransaction) {
                this.editorForm.patchValue(this.contributorAccountJournalTransaction);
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
