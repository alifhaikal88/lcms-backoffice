import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectContributionRevisionTask
} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {ContributionRevisionTaskSummary} from '@app/shared/models/contribution-revision.model';
import {
    findContributionRevisionTaskByTaskIdAction
} from '@app/registry/contribution-revisions/store/contribution-revision.action';

@Component({
    selector: 'lcms-contribution-revision-task-detail-page',
    template: `
        <lcms-contribution-revision-task-page
            [contributionRevisionTask]="contributionRevisionTask$ | async">
        </lcms-contribution-revision-task-page>
    `
})

export class ContributionRevisionTaskDetailPage implements OnInit {
    contributionRevisionTask$: Observable<ContributionRevisionTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributionRevisionTask$ = this.store.pipe(select(selectContributionRevisionTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributionRevisionTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
