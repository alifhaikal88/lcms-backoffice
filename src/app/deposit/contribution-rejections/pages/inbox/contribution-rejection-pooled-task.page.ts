import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ContributionRejectionTaskSummaryResult} from "@app/shared/models/contribution-rejection.model";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionRejectionPooledTaskResult
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";
import {
    countContributionRejectionTaskAction,
    findPooledContributionRejectionsAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-rejection-pooled-task-page',
    templateUrl: './contribution-rejection-pooled-task.page.html',
})
export class ContributionRejectionPooledTaskPage implements OnInit, OnDestroy {
    contributionRejectionPooledTaskResult$!: Observable<ContributionRejectionTaskSummaryResult>;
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
        this.contributionRejectionPooledTaskResult$ = this.store.pipe(select(selectContributionRejectionPooledTaskResult));
        this.store.dispatch(findPooledContributionRejectionsAction({filter: '', limit: this.limit, page:1}));
    }

    createTask() {
        this.router.navigate(['ContributionRejection/ContributionRejection-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionRejection/ContributionRejection-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionRejectionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributionRejectionTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.row || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledContributionRejectionsAction({filter: '', limit: this.limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionRejectionsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

