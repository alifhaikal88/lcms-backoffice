import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {ContributionRevisionTaskSummary} from '@app/shared/models/contribution-revision.model';
import {selectContributionRevisionTask} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {newContributionRevisionTaskAction} from '@app/registry/contribution-revisions/store/contribution-revision.action';

@Component({
    selector: 'lcms-contribution-revision-task-new-page',
    template: `
        <lcms-contribution-revision-workflow-page
            [contributionRevisionTask]="contributionRevisionTask$ | async">
        </lcms-contribution-revision-workflow-page>
    `
})

export class ContributionRevisionTaskNewPage implements OnInit {
    contributionRevisionTask$: Observable<ContributionRevisionTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributionRevisionTask$ = this.store.pipe(select(selectContributionRevisionTask));
    }

    ngOnInit(): void {
        this.store.dispatch(newContributionRevisionTaskAction());
    }
}
