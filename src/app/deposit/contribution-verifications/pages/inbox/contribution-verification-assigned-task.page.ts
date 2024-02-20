import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {ContributionVerificationTaskSummaryResult} from '@app/shared/models/contribution-verification.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DepositModuleState} from '@app/deposit/deposit.state';
import {DepositService} from '@app/services/deposit.service';
import {
    countAssignedContributionVerificationAction, countPooledContributionVerificationAction,
    findAssignedContributionVerificationsAction
} from "@app/deposit/contribution-verifications/store/contributor-verification.action";
import {
    selectContributionVerificationAssignedCountTask,
    selectContributionVerificationAssignedTaskResult
} from "@app/deposit/contribution-verifications/store/contributor-verification.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-assigned-task-page',
    templateUrl: './contribution-verification-assigned-task.page.html',
})
export class ContributionVerificationAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contribution Verification Request';
    contributionVerificationAssignedTaskResult$!: Observable<ContributionVerificationTaskSummaryResult>;
    contributionVerificationAssignedCountTask$!: Observable<number>;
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
        this.contributionVerificationAssignedTaskResult$ = this.store.pipe(select(selectContributionVerificationAssignedTaskResult));
        this.contributionVerificationAssignedCountTask$ = this.store.pipe(select(selectContributionVerificationAssignedCountTask));
        this.store.dispatch(findAssignedContributionVerificationsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedContributionVerificationAction());
    }

    createTask() {
        this.router.navigate(['deposit/contribution-verifications/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['deposit/contribution-verifications/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionVerificationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedContributionVerificationAction());
                this.store.dispatch(countPooledContributionVerificationAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributionVerificationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributionVerificationsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

