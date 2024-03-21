import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ContributionChannelProcessorTaskSummaryResult} from "@app/shared/models/contribution-channel-processor.model";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionChannelProcessorPooledCountTask,
    selectContributionChannelProcessorPooledTaskResult
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    countPooledContributionChannelProcessorAction,
    findPooledContributionChannelProcessorsAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-pooled-task-page',
    templateUrl: './contribution-channel-processor-pooled-task.page.html',
})
export class ContributionChannelProcessorPooledTaskPage implements OnInit, OnDestroy {
    contributionChannelProcessorPooledTaskResult$!: Observable<ContributionChannelProcessorTaskSummaryResult>;
    contributionChannelProcessorPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.contributionChannelProcessorPooledTaskResult$ = this.store.pipe(select(selectContributionChannelProcessorPooledTaskResult));
        this.contributionChannelProcessorPooledCountTask$ = this.store.pipe(select(selectContributionChannelProcessorPooledCountTask));
        this.store.dispatch(findPooledContributionChannelProcessorsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributionChannelProcessorAction());
    }

    createTask() {
        this.router.navigate(['ContributionChannelProcessor/ContributionChannelProcessor-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionChannelProcessor/ContributionChannelProcessor-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionChannelProcessorTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributionChannelProcessorAction());
                this.store.dispatch(countPooledContributionChannelProcessorAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributionChannelProcessorsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionChannelProcessorsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

