import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectContributionRevisionAssignedTaskResult,} from '../../store/contribution-revision.selector';
import {LIMIT} from '@app/app.constants';
import {ContributionRevisionTaskSummaryResult} from '@app/shared/models/contribution-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {RegistryModuleState} from '@app/registry/registry.state';
import {RegistryService} from '@app/services/registry.service';
import {
    countContributionRevisionTaskAction,
    findAssignedContributionRevisionsAction
} from '../../store/contribution-revision.action';

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-assigned-task-page',
    templateUrl: './contribution-revision-assigned-task.page.html',
})
export class ContributionRevisionAssignedTaskPage implements OnInit, OnDestroy {
    contributionRevisionAssignedTaskResult$!: Observable<ContributionRevisionTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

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
        this.contributionRevisionAssignedTaskResult$ = this.store.pipe(select(selectContributionRevisionAssignedTaskResult));
        this.store.dispatch(findAssignedContributionRevisionsAction({filter: '', limit: this.limit, page: 1}));
    }

    createTask() {
        this.router.navigate(['registry/contribution-revisions/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['registry/contribution-revisions/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributionRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countContributionRevisionTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributionRevisionsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedContributionRevisionsAction({filter: '', limit: this.limit, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

