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
import {MaintenanceModuleState} from '@app/registry/registry.state';
import {MaintenanceService} from '@app/services/registry.service';
import {
    countPooledContributorJournalAction,
    findPooledContributorJournalsAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';

@UntilDestroy()
@Component({
    selector: 'fm-contributor-journal-pooled-task-page',
    templateUrl: './contributor-journal-pooled-task.page.html',
})
export class ContributorJournalPooledTaskPage implements OnInit, OnDestroy {

    title = 'Work Order Request';
    ContributorJournalPooledTaskResult$: Observable<ContributorJournalTaskSummaryResult>;
    ContributorJournalPooledCountTask$: Observable<number>;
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
        {field: 'description', header: 'Keterangan', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
    activeTabIndex = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<MaintenanceModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public maintenanceService: MaintenanceService) {
    }

    ngOnInit() {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
        this.ContributorJournalPooledTaskResult$ = this.store.pipe(select(selectContributorJournalPooledTaskResult));
        this.ContributorJournalPooledCountTask$ = this.store.pipe(select(selectContributorJournalPooledCountTask));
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
        this.maintenanceService.completeContributorJournalTask(taskId)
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
        this.keyword = this.searchForm.get('filter').value;
        this.store.dispatch(findPooledContributorJournalsAction({filter: this.keyword, page}));
    }

    ngOnDestroy() {
    }
}

