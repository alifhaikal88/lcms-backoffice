import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectContributorRevisionTask} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {findContributorRevisionTaskByTaskIdAction} from '@app/registry/contributor-revisions/store/contributor-revision.action';

@Component({
    selector: 'lcms-contributor-revision-task-detail-page',
    template: `
        <lcms-contributor-revision-workflow-page
            [contributorRevisionTask]="contributorRevisionTask$ | async">
        </lcms-contributor-revision-workflow-page>
    `
})

export class ContributorRevisionTaskDetailPage implements OnInit {
    contributorRevisionTask$: Observable<ContributorRevisionTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorRevisionTask$ = this.store.pipe(select(selectContributorRevisionTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributorRevisionTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
