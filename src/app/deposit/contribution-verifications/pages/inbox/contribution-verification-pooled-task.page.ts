import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ContributionVerificationTaskSummaryResult} from "@app/shared/models/contribution-verification.model";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionVerificationPooledTaskResult
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {
    countContributionVerificationTaskAction,
    findPooledContributionVerificationsAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-pooled-task-page',
    templateUrl: './contribution-verification-pooled-task.page.html',
})
export class ContributionVerificationPooledTaskPage implements OnInit, OnDestroy {
    contributionVerificationPooledTaskResult$!: Observable<ContributionVerificationTaskSummaryResult>;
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
        this.contributionVerificationPooledTaskResult$ = this.store.pipe(select(selectContributionVerificationPooledTaskResult));
        this.store.dispatch(findPooledContributionVerificationsAction({filter: '', limit: this.limit, page: 1}));
    }

    createTask() {
        this.router.navigate(['ContributionVerification/ContributionVerification-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionVerification/ContributionVerification-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionVerificationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributionVerificationTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.row || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledContributionVerificationsAction({filter: '', limit: this.limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionVerificationsAction({filter: this.keyword, limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

