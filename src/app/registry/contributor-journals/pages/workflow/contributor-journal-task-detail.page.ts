import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectContributorJournalTask} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {ContributorJournalTaskSummary} from '@app/shared/models/contributor-journal.model';
import {findContributorJournalTaskByTaskIdAction} from '@app/registry/contributor-journals/store/contributor-journal.action';

@Component({
    selector: 'fm-contributor-journal-task-detail-page',
    template: `
        <fm-contributor-journal-workflow-page
            [ContributorJournalTask]="ContributorJournalTask$ | async">
        </fm-contributor-journal-workflow-page>
    `
})

export class ContributorJournalTaskDetailPage implements OnInit {
    ContributorJournalTask$: Observable<ContributorJournalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.ContributorJournalTask$ = this.store.pipe(select(selectContributorJournalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params: { taskId: string }) => {
            console.log(`taskId ${params.taskId}`);
            this.store.dispatch(findContributorJournalTaskByTaskIdAction({taskId: params.taskId}));
        });
    }
}
