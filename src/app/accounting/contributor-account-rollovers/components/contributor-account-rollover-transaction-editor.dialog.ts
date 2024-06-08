import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributorAccountRollover} from '@app/shared/models/contributor-account-rollover.model';
import {ContributorAccountRolloverTransaction} from '@app/shared/models/contributor-account-rollover-transaction.model';

@Component({
    selector: 'lcms-contributor-account-rollover-transaction-editor-dialog',
    templateUrl: './contributor-account-rollover-transaction-editor.dialog.html'
})

export class ContributorAccountRolloverTransactionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() contributorAccountRollover!: ContributorAccountRollover;
    @Input() contributorAccountRolloverTransaction!: ContributorAccountRolloverTransaction | null;
    @Output() onAdd: EventEmitter<ContributorAccountRolloverTransaction> = new EventEmitter<ContributorAccountRolloverTransaction>();
    @Output() onUpdate: EventEmitter<ContributorAccountRolloverTransaction> = new EventEmitter<ContributorAccountRolloverTransaction>();
    @Output() onDelete: EventEmitter<ContributorAccountRolloverTransaction> = new EventEmitter<ContributorAccountRolloverTransaction>();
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
        const value: ContributorAccountRolloverTransaction = {
            ...this.contributorAccountRolloverTransaction,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addTransaction() {
        const tag: ContributorAccountRolloverTransaction = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.contributorAccountRolloverTransaction != null;
        if (this.isEdit) {
            if (this.contributorAccountRolloverTransaction) {
                this.editorForm.patchValue(this.contributorAccountRolloverTransaction);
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
