import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributionRevisionPooledCountTask,
    selectContributionRevisionPooledTaskResult
} from '../../store/contribution-revision.selector';
import {LIMIT} from '../../../../app.constants';
import {ContributionRevisionTaskSummaryResult} from '../../../../shared/models/contribution-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countPooledContributionRevisionAction,
    findPooledContributionRevisionsAction
} from '../../store/contribution-revision.action';
import {RegistryModuleState} from "../../../registry.state";
import {RegistryService} from "../../../../services/registry.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-pooled-task-page',
    templateUrl: './contribution-revision-pooled-task.page.html',
})
export class ContributionRevisionPooledTaskPage implements OnInit, OnDestroy {
    contributionRevisionPooledTaskResult$!: Observable<ContributionRevisionTaskSummaryResult>;
    contributionRevisionPooledCountTask$!: Observable<number>;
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
        this.contributionRevisionPooledTaskResult$ = this.store.pipe(select(selectContributionRevisionPooledTaskResult));
        this.contributionRevisionPooledCountTask$ = this.store.pipe(select(selectContributionRevisionPooledCountTask));
        this.store.dispatch(findPooledContributionRevisionsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledContributionRevisionAction());
    }

    createTask() {
        this.router.navigate(['ContributionRevision/ContributionRevision-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['ContributionRevision/ContributionRevision-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeContributionRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledContributionRevisionAction());
                this.store.dispatch(countPooledContributionRevisionAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledContributionRevisionsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionRevisionsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

