import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributorJournalPooledTaskResult
} from '@app/accounting/contributor-journals/store/contributor-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorJournalTaskSummaryResult} from '@app/shared/models/contributor-journal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    claimContributorJournalTaskAction,
    claimContributorJournalTaskSuccessAction, completeContributorJournalTaskAction,
    countContributorJournalTaskAction,
    findPooledContributorJournalsAction
} from '../../store/contributor-journal.action';
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";
import {cl} from "@fullcalendar/core/internal-common";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-pooled-task-page',
    templateUrl: './contributor-journal-pooled-task.page.html',
})
export class ContributorJournalPooledTaskPage implements OnInit, OnDestroy {
    contributorJournalPooledTaskResult$!: Observable<ContributorJournalTaskSummaryResult>;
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
        this.contributorJournalPooledTaskResult$ = this.store.pipe(select(selectContributorJournalPooledTaskResult));
        this.store.dispatch(findPooledContributorJournalsAction({filter: '', page: 1}));
    }

    viewTask(taskId: string) {
        this.router.navigate(['/accounting/contributor-journals/inbox/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.store.dispatch(claimContributorJournalTaskAction({taskId: taskId}));
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeContributorJournalTaskAction({taskId: taskId}));
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributorJournalsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributorJournalsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

