import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectContributorJournalTask} from '@app/accounting/contributor-journals/store/contributor-journal.selector';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {
    findContributorJournalTaskByTaskIdAction
} from '@app/accounting/contributor-journals/store/contributor-journal.action';

@Component({
    selector: 'lcms-contributor-journal-task-detail-page',
    template: `
        <lcms-contributor-journal-task-page
            [contributorJournalTask]="contributorJournalTask$ | async">
        </lcms-contributor-journal-task-page>
    `
})

export class ContributorJournalTaskDetailPage implements OnInit {
    contributorJournalTask$: Observable<ContributorJournalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorJournalTask$ = this.store.pipe(select(selectContributorJournalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributorJournalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
