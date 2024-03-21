import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {ContributionChannelProcessorTaskSummaryResult} from '@app/shared/models/contribution-channel-processor.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from '@app/deposit/deposit.state';
import {DepositService} from '@app/services/deposit.service';
import {
    countAssignedContributionChannelProcessorAction,
    countPooledContributionChannelProcessorAction,
    findAssignedContributionChannelProcessorsAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    selectContributionChannelProcessorAssignedCountTask,
    selectContributionChannelProcessorAssignedTaskResult
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-assigned-task-page',
    templateUrl: './contribution-channel-processor-assigned-task.page.html',
})
export class ContributionChannelProcessorAssignedTaskPage implements OnInit, OnDestroy {
    contributionChannelProcessorAssignedTaskResult$!: Observable<ContributionChannelProcessorTaskSummaryResult>;
    contributionChannelProcessorAssignedCountTask$!: Observable<number>;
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
        this.contributionChannelProcessorAssignedTaskResult$ = this.store.pipe(select(selectContributionChannelProcessorAssignedTaskResult));
        this.contributionChannelProcessorAssignedCountTask$ = this.store.pipe(select(selectContributionChannelProcessorAssignedCountTask));
        this.store.dispatch(findAssignedContributionChannelProcessorsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['deposit/contribution-channel-processors/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['deposit/contribution-channel-processors/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionChannelProcessorTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedContributionChannelProcessorAction());
                this.store.dispatch(countPooledContributionChannelProcessorAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributionChannelProcessorsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributionChannelProcessorsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

