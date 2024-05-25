import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {GazetteDeclaration} from '@app/shared/models/gazette-declaration.model';
import {GazetteDeclarationTransaction} from "@app/shared/models/gazette-declaration-transaction.model";

@Component({
    selector: 'lcms-gazette-declaration-transaction-editor-dialog',
    templateUrl: './gazette-declaration-transaction-editor.dialog.html'
})

export class GazetteDeclarationTransactionEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    isEdit: boolean = false;

    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @Input() showDialog: boolean = false;
    @Input() gazetteDeclaration!: GazetteDeclaration;
    @Input() gazetteDeclarationTransaction!: GazetteDeclarationTransaction | null;
    @Output() onAdd: EventEmitter<GazetteDeclarationTransaction> = new EventEmitter<GazetteDeclarationTransaction>();
    @Output() onUpdate: EventEmitter<GazetteDeclarationTransaction> = new EventEmitter<GazetteDeclarationTransaction>();
    @Output() onDelete: EventEmitter<GazetteDeclarationTransaction> = new EventEmitter<GazetteDeclarationTransaction>();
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
        const value: GazetteDeclarationTransaction = {
            ...this.gazetteDeclarationTransaction,
            ...this.editorForm.value
        };
        this.onUpdate.emit(value);
        this.hide();
    }

    addTransaction() {
        const tag: GazetteDeclarationTransaction = {
            ...this.editorForm.value
        };
        this.onAdd.emit(tag);
        this.hide();
    }

    show() {
        this.isEdit = this.gazetteDeclarationTransaction != null;
        if (this.isEdit) {
            if (this.gazetteDeclarationTransaction) {
                this.editorForm.patchValue(this.gazetteDeclarationTransaction);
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
