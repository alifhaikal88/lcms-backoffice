import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {ContributionRejectionTaskSummary} from "@app/shared/models/contribution-rejection.model";
import {
    selectContributionRejectionTask
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";
import {
    findContributionRejectionTaskByTaskIdAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";

@Component({
    selector: 'lcms-contribution-rejection-task-detail-page',
    template: `
        <lcms-contribution-rejection-task-page
            [contributionRejectionTask]="contributionRejectionTask$ | async">
        </lcms-contribution-rejection-task-page>
    `
})

export class ContributionRejectionTaskDetailPage implements OnInit {
    contributionRejectionTask$: Observable<ContributionRejectionTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributionRejectionTask$ = this.store.pipe(select(selectContributionRejectionTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributionRejectionTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
