import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
    selectContributorAccountRolloverPooledTaskResult
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorAccountRolloverTaskSummaryResult} from '@app/shared/models/contributor-account-rollover.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    claimContributorAccountRolloverTaskAction,
    completeContributorAccountRolloverTaskAction,
    findPooledContributorAccountRolloversAction
} from '../../store/contributor-account-rollover.action';
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-rollover-pooled-task-page',
    templateUrl: './contributor-account-rollover-pooled-task.page.html',
})
export class ContributorAccountRolloverPooledTaskPage implements OnInit, OnDestroy {
    contributorAccountRolloverPooledTaskResult$!: Observable<ContributorAccountRolloverTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.contributorAccountRolloverPooledTaskResult$ = this.store.pipe(select(selectContributorAccountRolloverPooledTaskResult));
        this.store.dispatch(findPooledContributorAccountRolloversAction({filter: '', limit:100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/accounting/contributor-account-rollovers/inbox/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimContributorAccountRolloverTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeContributorAccountRolloverTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributorAccountRolloversAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributorAccountRolloversAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

