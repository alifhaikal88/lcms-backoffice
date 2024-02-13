import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributorRevisionAssignedCountTask,
    selectContributorRevisionAssignedTaskResult,
} from '../../store/contributor-revision.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorRevisionTaskSummaryResult} from '@app/shared/models/contributor-revision.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {RegistryModuleState} from '@app/registry/registry.state';
import {RegistryService} from '@app/services/registry.service';
import {
    countAssignedContributorRevisionAction, countPooledContributorRevisionAction,
    findAssignedContributorRevisionsAction, findPooledContributorRevisionsAction
} from '../../store/contributor-revision.action';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-assigned-task-page',
    templateUrl: './contributor-revision-assigned-task.page.html',
})
export class ContributorRevisionAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Revision Request';
    contributorRevisionAssignedTaskResult$!: Observable<ContributorRevisionTaskSummaryResult>;
    contributorRevisionAssignedCountTask$!: Observable<number>;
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
        this.contributorRevisionAssignedTaskResult$ = this.store.pipe(select(selectContributorRevisionAssignedTaskResult));
        this.contributorRevisionAssignedCountTask$ = this.store.pipe(select(selectContributorRevisionAssignedCountTask));
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedContributorRevisionAction());
    }

    createTask() {
        this.router.navigate(['registry/contributor-revisions/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['registry/contributor-revisions/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributorRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedContributorRevisionAction());
                this.store.dispatch(countPooledContributorRevisionAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

