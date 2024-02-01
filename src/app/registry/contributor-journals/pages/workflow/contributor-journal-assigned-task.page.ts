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
} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorJournalTaskSummaryResult} from '@app/shared/models/contributor-journal.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {RegistryModuleState} from '@app/registry/registry.state';
import {RegistryService} from '@app/services/registry.service';
import {
    countAssignedContributorJournalAction, countPooledContributorJournalAction,
    findAssignedContributorJournalsAction, findPooledContributorJournalsAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';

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
                public store: Store<RegistryModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public registryService: RegistryService) {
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
        this.router.navigate(['registry/contributor-journals/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['registry/contributor-journals/task', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributorJournalTask(taskId)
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

