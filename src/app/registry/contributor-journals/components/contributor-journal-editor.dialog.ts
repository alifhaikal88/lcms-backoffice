import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {StockReceivement} from '@app/shared/models/stock-receivement.model';
import {ContributorJournal} from "@app/shared/models/contributor-journal.model";

@Component({
    selector: 'fm-contributor-journal-editor-dialog',
    templateUrl: './contributor-journal-editor.dialog.html'
})

export class ContributorJournalEditorDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Input() ContributorJournal: ContributorJournal;
    @Output() update: EventEmitter<ContributorJournal> = new EventEmitter<ContributorJournal>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            description: [null, Validators.required],
            asset: [null, Validators.required],
        });
    }

    doUpdate() {
        const value: ContributorJournal = {
            ...this.ContributorJournal,
            ...this.editorForm.value
        };
        this.update.emit(value);
        this.hide();
    }

    show() {
        this.editorForm.patchValue(this.ContributorJournal);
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
