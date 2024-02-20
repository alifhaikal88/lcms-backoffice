import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ContributionVerificationTaskSummaryResult} from "@app/shared/models/contribution-verification.model";
import {DepositService} from "@app/services/deposit.service";
import {
    selectContributionVerificationPooledCountTask,
    selectContributionVerificationPooledTaskResult
} from "@app/deposit/contribution-verifications/store/contributor-verification.selector";
import {
    countPooledContributionVerificationAction,
    findPooledContributionVerificationsAction
} from "@app/deposit/contribution-verifications/store/contributor-verification.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-pooled-task-page',
    templateUrl: './contribution-verification-pooled-task.page.html',
})
export class ContributionVerificationPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contribution Verification';
    contributionVerificationPooledTaskResult$!: Observable<ContributionVerificationTaskSummaryResult>;
    contributionVerificationPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No ContributionVerification Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No ContributionVerification', style: {class: 'col-0-25'}},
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
        this.contributionVerificationPooledTaskResult$ = this.store.pipe(select(selectContributionVerificationPooledTaskResult));
        this.contributionVerificationPooledCountTask$ = this.store.pipe(select(selectContributionVerificationPooledCountTask));
        this.store.dispatch(findPooledContributionVerificationsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributionVerificationAction());
    }

    createTask() {
        this.router.navigate(['ContributionVerification/ContributionVerification-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionVerification/ContributionVerification-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionVerificationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributionVerificationAction());
                this.store.dispatch(countPooledContributionVerificationAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributionVerificationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionVerificationsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

