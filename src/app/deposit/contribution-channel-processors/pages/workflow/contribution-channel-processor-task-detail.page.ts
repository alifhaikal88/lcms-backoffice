import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {ContributionChannelProcessorTaskSummary} from "@app/shared/models/contribution-channel-processor.model";
import {
    selectContributionChannelProcessorTask
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    findContributionChannelProcessorTaskByTaskIdAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

@Component({
    selector: 'lcms-contribution-channel-processor-task-detail-page',
    template: `
        <lcms-contribution-channel-processor-task-page
            [contributionChannelProcessorTask]="contributionChannelProcessorTask$ | async">
        </lcms-contribution-channel-processor-task-page>
    `
})

export class ContributionChannelProcessorTaskDetailPage implements OnInit {
    contributionChannelProcessorTask$: Observable<ContributionChannelProcessorTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.contributionChannelProcessorTask$ = this.store.pipe(select(selectContributionChannelProcessorTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findContributionChannelProcessorTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
