import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributorRevisionPooledCountTask,
    selectContributorRevisionPooledTaskResult
} from '../../store/contributor-revision.selector';
import {LIMIT} from '../../../../app.constants';
import {ContributorRevisionTaskSummaryResult} from '../../../../shared/models/contributor-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countPooledContributorRevisionAction,
    findPooledContributorRevisionsAction
} from '../../store/contributor-revision.action';
import {RegistryModuleState} from "../../../registry.state";
import {RegistryService} from "../../../../services/registry.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-pooled-task-page',
    templateUrl: './contributor-revision-pooled-task.page.html',
})
export class ContributorRevisionPooledTaskPage implements OnInit, OnDestroy {
    contributorRevisionPooledTaskResult$!: Observable<ContributorRevisionTaskSummaryResult>;
    contributorRevisionPooledCountTask$!: Observable<number>;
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
        this.contributorRevisionPooledTaskResult$ = this.store.pipe(select(selectContributorRevisionPooledTaskResult));
        this.contributorRevisionPooledCountTask$ = this.store.pipe(select(selectContributorRevisionPooledCountTask));
        this.store.dispatch(findPooledContributorRevisionsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributorRevisionAction());
    }

    createTask() {
        this.router.navigate(['ContributorRevision/ContributorRevision-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributorRevision/ContributorRevision-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributorRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributorRevisionAction());
                this.store.dispatch(countPooledContributorRevisionAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributorRevisionsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributorRevisionsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

