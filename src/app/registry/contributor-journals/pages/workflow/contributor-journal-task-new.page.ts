import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {selectContributorJournalTask} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {newContributorJournalTaskAction} from '@app/registry/contributor-journals/store/contributor-journal.action';

@Component({
    selector: 'fm-contributor-journal-task-new-page',
    template: `
        <fm-contributor-journal-workflow-page
            [ContributorJournalTask]="ContributorJournalTask$ | async">
        </fm-contributor-journal-workflow-page>
    `
})

export class ContributorJournalTaskNewPage implements OnInit {
    ContributorJournalTask$: Observable<ContributorJournalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.ContributorJournalTask$ = this.store.pipe(select(selectContributorJournalTask));
    }

    ngOnInit(): void {
        this.store.dispatch(newContributorJournalTaskAction());
    }
}
