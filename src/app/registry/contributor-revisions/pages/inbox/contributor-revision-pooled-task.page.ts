import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectContributorRevisionPooledTaskResult} from '../../store/contributor-revision.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorRevisionTaskSummaryResult} from '@app/shared/models/contributor-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countContributorRevisionTaskAction,
    findPooledContributorRevisionsAction
} from '../../store/contributor-revision.action';
import {RegistryModuleState} from "@app/registry/registry.state";
import {RegistryService} from "@app/services/registry.service";
@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-pooled-task-page',
    templateUrl: './contributor-revision-pooled-task.page.html',
})
export class ContributorRevisionPooledTaskPage implements OnInit, OnDestroy {
    contributorRevisionPooledTaskResult$!: Observable<ContributorRevisionTaskSummaryResult>;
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
        this.contributorRevisionPooledTaskResult$ = this.store.pipe(select(selectContributorRevisionPooledTaskResult));
        this.store.dispatch(findPooledContributorRevisionsAction({filter: '', limit: this.limit, page: 1}));
    }

    createTask() {
        this.router.navigate(['ContributorRevision/ContributorRevision-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributorRevision/ContributorRevision-tasks/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.registryService.claimContributorRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributorRevisionTaskAction());
            });
    }



    completeTask(taskId: string) {
        this.registryService.completeContributorRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributorRevisionTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledContributorRevisionsAction({filter: '', limit: this.limit, page}));
    }

    filterPoolData(page: number = 1, limit: number = this.limit) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributorRevisionsAction({filter: this.keyword, limit, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

