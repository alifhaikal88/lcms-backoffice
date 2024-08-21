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
    selectContributionChannelProcessorPooledTaskResult
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    countContributionChannelProcessorTaskAction,
    findPooledContributionChannelProcessorsAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {LIMIT} from "@app/app.constants";
import {countHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-pooled-task-page',
    templateUrl: './contribution-channel-processor-pooled-task.page.html',
})
export class ContributionChannelProcessorPooledTaskPage implements OnInit, OnDestroy {
    contributionChannelProcessorPooledTaskResult$!: Observable<ContributionChannelProcessorTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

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
        this.store.dispatch(findPooledContributionChannelProcessorsAction({filter: '', limit: this.limit, page: 1}));
    }

    createTask() {
        this.router.navigate(['ContributionChannelProcessor/ContributionChannelProcessor-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionChannelProcessor/ContributionChannelProcessor-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.depositService.claimContributionChannelProcessorTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countHajjWithdrawalTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionChannelProcessorTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributionChannelProcessorTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.row || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledContributionChannelProcessorsAction({filter: '', limit: this.limit, page: page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionChannelProcessorsAction({
            filter: this.keyword,
            limit: this.limit,
            page: page
        }));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

