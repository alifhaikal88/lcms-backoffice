import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {ContributionVerificationTaskSummary} from "@app/shared/models/contribution-verification.model";
import {
    selectContributionVerificationTask
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    findContributionVerificationTaskByTaskIdAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@Component({
    selector: 'lcms-contribution-verification-task-detail-page',
    template: `
        <lcms-contribution-verification-task-page
            [contributionVerificationTask]="contributionVerificationTask$ | async">
        </lcms-contribution-verification-task-page>
    `
})

export class ContributionVerificationTaskDetailPage implements OnInit {
    contributionVerificationTask$: Observable<ContributionVerificationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributionVerificationTask$ = this.store.pipe(select(selectContributionVerificationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributionVerificationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
