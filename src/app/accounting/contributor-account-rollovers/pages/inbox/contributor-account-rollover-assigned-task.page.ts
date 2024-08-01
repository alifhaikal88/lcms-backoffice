import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {selectContributorAccountRolloverAssignedTaskResult,} from '../../store/contributor-account-rollover.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorAccountRolloverTaskSummaryResult} from '@app/shared/models/contributor-account-rollover.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {
    completeContributorAccountRolloverTaskAction,
    findAssignedContributorAccountRolloversAction
} from '../../store/contributor-account-rollover.action';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-rollover-assigned-task-page',
    templateUrl: './contributor-account-rollover-assigned-task.page.html',
})
export class ContributorAccountRolloverAssignedTaskPage implements OnInit, OnDestroy {
    contributorAccountRolloverAssignedTaskResult$!: Observable<ContributorAccountRolloverTaskSummaryResult>;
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
        this.contributorAccountRolloverAssignedTaskResult$ = this.store.pipe(select(selectContributorAccountRolloverAssignedTaskResult));
        this.store.dispatch(findAssignedContributorAccountRolloversAction({filter: '', limit:100, page: 1}));
        // this.store.dispatch(countAssignedContributorAccountRolloverAction());
    }

    createTask() {
        this.router.navigate(['accounting/contributor-account-rollovers/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/contributor-account-rollovers/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeContributorAccountRolloverTaskAction({taskId: taskId}));
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributorAccountRolloversAction({filter: '', limit:100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributorAccountRolloversAction({filter: '', limit:limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

