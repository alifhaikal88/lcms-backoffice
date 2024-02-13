import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {ContributionJournalDrafter} from "@app/shared/models/contribution-journal-drafter.model";
import {ContributorJournalDrafter} from "@app/shared/models/contributor-journal-drafter.model";

@Component({
    selector: 'lcms-contribution-journal-drafter-dialog',
    templateUrl: './contributor-journal-drafter.dialog.html'
})

export class ContributorJournalDrafterDialog implements OnInit, OnDestroy {

    editorForm: FormGroup;
    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() showDialog: boolean;
    @Output() onDraft: EventEmitter<ContributorJournalDrafter> = new EventEmitter<ContributorJournalDrafter>();
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            journalCategory: [null, Validators.required],
        });
    }

    doDraft() {
        const value: ContributorJournalDrafter = {
            ...this.editorForm.value
        };
        this.onDraft.emit(value);
        this.hide();
    }


    show() {
    }

    hide() {
        this.editorForm.reset();
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
        this.onDraft.unsubscribe();
    }
}
