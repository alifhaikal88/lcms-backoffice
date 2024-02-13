import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {selectContributorJournalTask} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {
    newContributorJournalTaskAction,
    startContributorJournalTaskAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {ContributorJournalDrafter} from "@app/shared/models/contributor-journal-drafter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-contributor-journal-starter-page',
    templateUrl: './contributor-journal-starter.page.html'
})

export class ContributorJournalStarterPage implements OnInit {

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
        const value: ContributorJournalDrafter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributorJournalTaskAction(value));
    }
}
