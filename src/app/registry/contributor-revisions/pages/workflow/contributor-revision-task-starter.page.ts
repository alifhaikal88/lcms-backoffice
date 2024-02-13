import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startContributorJournalTaskAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ContributorRevisionTaskStarter} from "@app/shared/models/contributor-revision-task-starter.model";
import {
    startContributorRevisionTaskAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";

@Component({
    selector: 'lcms-contributor-revision-task-starter-page',
    templateUrl: './contributor-revision-task-starter.page.html'
})

export class ContributorRevisionTaskStarterPage implements OnInit {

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
        const value: ContributorRevisionTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributorRevisionTaskAction(value));
    }
}
