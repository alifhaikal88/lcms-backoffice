import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {LIMIT} from '@app/app.constants';
import {ContributionRejectionTaskSummaryResult} from '@app/shared/models/contribution-rejection.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DepositModuleState} from '@app/deposit/deposit.state';
import {DepositService} from '@app/services/deposit.service';
import {
    countContributionRejectionTaskAction,
    findAssignedContributionRejectionsAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {
    selectContributionRejectionAssignedTaskResult
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-rejection-assigned-task-page',
    templateUrl: './contribution-rejection-assigned-task.page.html',
})
export class ContributionRejectionAssignedTaskPage implements OnInit, OnDestroy {
    contributionRejectionAssignedTaskResult$!: Observable<ContributionRejectionTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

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
        this.contributionRejectionAssignedTaskResult$ = this.store.pipe(select(selectContributionRejectionAssignedTaskResult));
        this.store.dispatch(findAssignedContributionRejectionsAction({filter: '', limit: this.limit, page:1}));
        // this.store.dispatch(countAssignedContributionRejectionAction());
    }

    createTask() {
        this.router.navigate(['deposit/contribution-rejections/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['deposit/contribution-rejections/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.depositService.completeContributionRejectionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countContributionRejectionTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributionRejectionsAction({filter: '', limit: this.limit, page:1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.row || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedContributionRejectionsAction({filter: '', limit: this.limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

