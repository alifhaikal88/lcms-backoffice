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
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startContributionRevisionTaskAction
} from "@app/registry/contribution-revisions/store/contribution-revision.action";
import {ContributionRevisionTaskStarter} from "@app/shared/models/contribution-revision-task-starter.model";

@Component({
    selector: 'lcms-contribution-revision-task-starter-page',
    templateUrl: './contribution-revision-task-starter.page.html'
})

export class ContributionRevisionTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            contributor: [null, Validators.required],
            contributionAmount: [0.00, Validators.required],
            description: [null, Validators.required],
            revisionCategory: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributionRevisionTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributionRevisionTaskAction(value));
    }
}
