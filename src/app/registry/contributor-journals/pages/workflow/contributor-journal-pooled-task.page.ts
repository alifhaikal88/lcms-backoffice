import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributorJournalPooledCountTask,
    selectContributorJournalPooledTaskResult
} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorJournalTaskSummaryResult} from '@app/shared/models/contributor-journal.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    countPooledContributorJournalAction,
    findPooledContributorJournalsAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {RegistryModuleState} from "@app/registry/registry.state";
import {RegistryService} from "@app/services/registry.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-journal-pooled-task-page',
    templateUrl: './contributor-journal-pooled-task.page.html',
})
export class ContributorJournalPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Journal';
    contributorJournalPooledTaskResult$!: Observable<ContributorJournalTaskSummaryResult>;
    contributorJournalPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No ContributorJournal Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No ContributorJournal', style: {class: 'col-0-25'}},
        {field: 'createdDate', header: 'Tkh Permohonan', style: {class: 'col-0-25'}},
        {field: 'departmentCode', header: 'Jabatan', style: {class: 'col-0-25'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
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
        this.contributorJournalPooledTaskResult$ = this.store.pipe(select(selectContributorJournalPooledTaskResult));
        this.contributorJournalPooledCountTask$ = this.store.pipe(select(selectContributorJournalPooledCountTask));
        this.store.dispatch(findPooledContributorJournalsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributorJournalAction());
    }

    createTask() {
        this.router.navigate(['ContributorJournal/ContributorJournal-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributorJournal/ContributorJournal-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributorJournalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributorJournalAction());
                this.store.dispatch(countPooledContributorJournalAction());
            });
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

