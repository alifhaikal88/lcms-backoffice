import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {selectContributorRevisionTask} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {newContributorRevisionTaskAction} from '@app/registry/contributor-revisions/store/contributor-revision.action';

@Component({
    selector: 'lcms-contributor-revision-task-new-page',
    template: `
        <lcms-contributor-revision-workflow-page
            [contributorRevisionTask]="contributorRevisionTask$ | async">
        </lcms-contributor-revision-workflow-page>
    `
})

export class ContributorRevisionTaskNewPage implements OnInit {
    contributorRevisionTask$: Observable<ContributorRevisionTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorRevisionTask$ = this.store.pipe(select(selectContributorRevisionTask));
    }

    ngOnInit(): void {
        this.store.dispatch(newContributorRevisionTaskAction());
    }
}
