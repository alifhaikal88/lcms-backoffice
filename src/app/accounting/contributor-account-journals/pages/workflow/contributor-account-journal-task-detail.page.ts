import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectContributorAccountJournalTask
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.selector';
import {ContributorAccountJournalTaskSummary} from '@app/shared/models/contributor-account-journal.model';
import {
    findContributorAccountJournalTaskByTaskIdAction
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.action';

@Component({
    selector: 'lcms-contributor-account-journal-task-detail-page',
    template: `
        <lcms-contributor-account-journal-task-page
            [contributorAccountJournalTask]="contributorAccountJournalTask$ | async">
        </lcms-contributor-account-journal-task-page>
    `
})

export class ContributorAccountJournalTaskDetailPage implements OnInit {
    contributorAccountJournalTask$: Observable<ContributorAccountJournalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorAccountJournalTask$ = this.store.pipe(select(selectContributorAccountJournalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributorAccountJournalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
