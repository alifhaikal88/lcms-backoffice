import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
    selectContributorAccountJournalPooledTaskResult
} from '@app/accounting/contributor-account-journals/store/contributor-account-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorAccountJournalTaskSummaryResult} from '@app/shared/models/contributor-account-journal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    claimContributorAccountJournalTaskAction,
    completeContributorAccountJournalTaskAction,
    findPooledContributorAccountJournalsAction
} from '../../store/contributor-account-journal.action';
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-journal-pooled-task-page',
    templateUrl: './contributor-account-journal-pooled-task.page.html',
})
export class ContributorAccountJournalPooledTaskPage implements OnInit, OnDestroy {
    contributorAccountJournalPooledTaskResult$!: Observable<ContributorAccountJournalTaskSummaryResult>;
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
        this.contributorAccountJournalPooledTaskResult$ = this.store.pipe(select(selectContributorAccountJournalPooledTaskResult));
        this.store.dispatch(findPooledContributorAccountJournalsAction({filter: '', limit:100, page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/accounting/contributor-account-journals/inbox/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimContributorAccountJournalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeContributorAccountJournalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributorAccountJournalsAction({filter: '',limit:limit, page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributorAccountJournalsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

