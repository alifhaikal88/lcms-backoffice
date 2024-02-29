import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ContributionRejectionTaskSummaryResult} from "@app/shared/models/contribution-rejection.model";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionRejectionPooledCountTask,
    selectContributionRejectionPooledTaskResult
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";
import {
    countPooledContributionRejectionAction,
    findPooledContributionRejectionsAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-rejection-pooled-task-page',
    templateUrl: './contribution-rejection-pooled-task.page.html',
})
export class ContributionRejectionPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contribution Rejection';
    contributionRejectionPooledTaskResult$!: Observable<ContributionRejectionTaskSummaryResult>;
    contributionRejectionPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No ContributionRejection Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No ContributionRejection', style: {class: 'col-0-25'}},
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
        this.contributionRejectionPooledTaskResult$ = this.store.pipe(select(selectContributionRejectionPooledTaskResult));
        this.contributionRejectionPooledCountTask$ = this.store.pipe(select(selectContributionRejectionPooledCountTask));
        this.store.dispatch(findPooledContributionRejectionsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributionRejectionAction());
    }

    createTask() {
        this.router.navigate(['ContributionRejection/ContributionRejection-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionRejection/ContributionRejection-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionRejectionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributionRejectionAction());
                this.store.dispatch(countPooledContributionRejectionAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributionRejectionsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionRejectionsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

