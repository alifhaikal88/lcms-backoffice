import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {selectContributorJournalTask} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {newContributorJournalTaskAction} from '@app/registry/contributor-journals/store/contributor-journal.action';

@Component({
    selector: 'lcms-contributor-journal-task-new-page',
    template: `
        <lcms-contributor-journal-workflow-page
            [contributorJournalTask]="contributorJournalTask$ | async">
        </lcms-contributor-journal-workflow-page>
    `
})

export class ContributorJournalTaskNewPage implements OnInit {
    contributorJournalTask$: Observable<ContributorJournalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorJournalTask$ = this.store.pipe(select(selectContributorJournalTask));
    }

    ngOnInit(): void {
        this.store.dispatch(newContributorJournalTaskAction());
    }
}
