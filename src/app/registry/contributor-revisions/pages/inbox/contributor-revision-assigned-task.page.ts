import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {debounceTime, Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectContributorRevisionAssignedTaskResult,} from '../../store/contributor-revision.selector';
import {LIMIT} from '@app/app.constants';
import {ContributorRevisionTaskSummaryResult} from '@app/shared/models/contributor-revision.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {RegistryModuleState} from '@app/registry/registry.state';
import {RegistryService} from '@app/services/registry.service';
import {
    countContributorRevisionTaskAction,
    findAssignedContributorRevisionsAction
} from '../../store/contributor-revision.action';


@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-assigned-task-page',
    templateUrl: './contributor-revision-assigned-task.page.html',
})
export class ContributorRevisionAssignedTaskPage implements OnInit, OnDestroy {
    contributorRevisionAssignedTaskResult$!: Observable<ContributorRevisionTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        public fb: FormBuilder,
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
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', limit: this.limit, page: 1}));
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findAssignedContributorRevisionsAction({
            filter: this.searchForm.controls['filter'].value,
            limit: this.limit,
            page: 1
        }));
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
                this.store.dispatch(countContributorRevisionTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', limit: this.limit, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const page = (offset / this.limit) + 1;
        this.store.dispatch(findAssignedContributorRevisionsAction({filter: '', limit: this.limit, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

