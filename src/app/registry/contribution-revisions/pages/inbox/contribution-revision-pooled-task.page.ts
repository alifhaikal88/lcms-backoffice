import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectContributionRevisionPooledTaskResult
} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {LIMIT} from '@app/app.constants';
import {ContributionRevisionTaskSummaryResult} from '@app/shared/models/contribution-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    countContributionRevisionTaskAction,
    findPooledContributionRevisionsAction
} from '../../store/contribution-revision.action';
import {RegistryModuleState} from "@app/registry/registry.state";
import {RegistryService} from "@app/services/registry.service";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-pooled-task-page',
    templateUrl: './contribution-revision-pooled-task.page.html',
})
export class ContributionRevisionPooledTaskPage implements OnInit, OnDestroy {
    contributionRevisionPooledTaskResult$!: Observable<ContributionRevisionTaskSummaryResult>;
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
        this.contributionRevisionPooledTaskResult$ = this.store.pipe(select(selectContributionRevisionPooledTaskResult));
        this.store.dispatch(findPooledContributionRevisionsAction({filter: '', limit: this.limit, page: 1}));
    }

    claimTask(taskId: string) {
        this.registryService.claimContributionRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributionRevisionTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.registryService.completeContributionRevisionTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countContributionRevisionTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findPooledContributionRevisionsAction({filter: '', limit: this.limit, page}));
    }

    filterPoolData(page: number = 1, limit: number = this.limit ) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledContributionRevisionsAction({filter: this.keyword, limit, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

