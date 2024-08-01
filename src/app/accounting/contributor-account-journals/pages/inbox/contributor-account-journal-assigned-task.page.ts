import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {selectContributorAccountJournalAssignedTaskResult,} from '../../store/contributor-account-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorAccountJournalTaskSummaryResult} from '@app/shared/models/contributor-account-journal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    completeContributorAccountJournalTaskAction,
    findAssignedContributorAccountJournalsAction
} from '../../store/contributor-account-journal.action';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-journal-assigned-task-page',
    templateUrl: './contributor-account-journal-assigned-task.page.html',
})
export class ContributorAccountJournalAssignedTaskPage implements OnInit, OnDestroy {
    contributorAccountJournalAssignedTaskResult$!: Observable<ContributorAccountJournalTaskSummaryResult>;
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
        this.contributorAccountJournalAssignedTaskResult$ = this.store.pipe(select(selectContributorAccountJournalAssignedTaskResult));
        this.store.dispatch(findAssignedContributorAccountJournalsAction({filter: '', limit:100, page: 1}));
        // this.store.dispatch(countAssignedContributorAccountJournalAction());
    }

    createTask() {
        this.router.navigate(['accounting/contributor-account-journals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/contributor-account-journals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeContributorAccountJournalTaskAction({taskId: taskId}));
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributorAccountJournalsAction({filter: '', limit:100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributorAccountJournalsAction({filter: '', limit:limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

