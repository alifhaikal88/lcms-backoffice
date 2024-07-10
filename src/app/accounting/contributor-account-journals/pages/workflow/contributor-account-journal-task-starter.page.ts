import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startContributorAccountJournalTaskAction
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';
import {ContributorAccountJournalTaskStarter} from "@app/shared/models/contributor-account-journal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-contributor-account-journal-task-starter-page',
    templateUrl: './contributor-account-journal-task-starter.page.html'
})

export class ContributorAccountJournalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            journalCategory: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributorAccountJournalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributorAccountJournalTaskAction(value));
    }
}
