import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributorJournalAssignedCountTask,
    selectContributorJournalAssignedTaskResult,
} from '../../store/contributor-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorJournalTaskSummaryResult} from '@app/shared/models/contributor-journal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    countAssignedContributorJournalAction,
    countPooledContributorJournalAction,
    findAssignedContributorJournalsAction
} from '../../store/contributor-journal.action';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-assigned-task-page',
    templateUrl: './contributor-journal-assigned-task.page.html',
})
export class ContributorJournalAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Journal Request';
    contributorJournalAssignedTaskResult$!: Observable<ContributorJournalTaskSummaryResult>;
    contributorJournalAssignedCountTask$!: Observable<number>;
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
        this.contributorJournalAssignedTaskResult$ = this.store.pipe(select(selectContributorJournalAssignedTaskResult));
        this.contributorJournalAssignedCountTask$ = this.store.pipe(select(selectContributorJournalAssignedCountTask));
        this.store.dispatch(findAssignedContributorJournalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedContributorJournalAction());
    }

    createTask() {
        this.router.navigate(['accounting/contributor-journals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/contributor-journals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.accountingService.completeContributorJournalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedContributorJournalAction());
                this.store.dispatch(countPooledContributorJournalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributorJournalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributorJournalsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

