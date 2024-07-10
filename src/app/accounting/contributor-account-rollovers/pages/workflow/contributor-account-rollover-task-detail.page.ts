import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectContributorAccountRolloverTask
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.selector';
import {ContributorAccountRolloverTaskSummary} from '@app/shared/models/contributor-account-rollover.model';
import {
    findContributorAccountRolloverTaskByTaskIdAction
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';

@Component({
    selector: 'lcms-contributor-account-rollover-task-detail-page',
    template: `
        <lcms-contributor-account-rollover-task-page
            [contributorAccountRolloverTask]="contributorAccountRolloverTask$ | async">
        </lcms-contributor-account-rollover-task-page>
    `
})

export class ContributorAccountRolloverTaskDetailPage implements OnInit {
    contributorAccountRolloverTask$: Observable<ContributorAccountRolloverTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributorAccountRolloverTask$ = this.store.pipe(select(selectContributorAccountRolloverTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributorAccountRolloverTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
