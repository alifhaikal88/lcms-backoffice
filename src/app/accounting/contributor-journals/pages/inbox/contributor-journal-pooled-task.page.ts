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
} from '../../store/contributor-journal.selector';
import {LIMIT} from '../../../../app.constants';
import {ContributorJournalTaskSummaryResult} from '../../../../shared/models/contributor-journal.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countPooledContributorJournalAction,
    findPooledContributorJournalsAction
} from '../../store/contributor-journal.action';
import {AccountingModuleState} from "../../../accounting.state";
import {AccountingService} from "../../../../services/accounting.service";
import {
    countAssignedProgramWithdrawalAction,
    countPooledProgramWithdrawalAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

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

    claimTask(taskId: string) {
        this.accountingService.claimContributorJournalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedProgramWithdrawalAction());
                this.store.dispatch(countPooledProgramWithdrawalAction());
            });
    }

    completeTask(taskId: string) {
        this.accountingService.completeContributorJournalTask(taskId)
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

