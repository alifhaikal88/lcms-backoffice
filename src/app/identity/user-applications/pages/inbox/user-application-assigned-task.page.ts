import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
    selectUserApplicationAssignedTaskResult,
} from '@app/identity/user-applications/store/user-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserApplicationTaskSummaryResult} from '@app/shared/models/user-application.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {IdentityModuleState} from '@app/identity/identity.state';
import {IdentityService} from '@app/services/identity.service';
import {
    completeUserApplicationTaskAction,
    findAssignedUserApplicationsAction
} from '@app/identity/user-applications/store/user-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-assigned-task-page',
    templateUrl: './user-application-assigned-task.page.html',
})
export class UserApplicationAssignedTaskPage implements OnInit, OnDestroy {
    userApplicationAssignedTaskResult$!: Observable<UserApplicationTaskSummaryResult>;
    userApplicationAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<IdentityModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public identityService: IdentityService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.userApplicationAssignedTaskResult$ = this.store.pipe(select(selectUserApplicationAssignedTaskResult));
        this.store.dispatch(findAssignedUserApplicationsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['/identity/user-applications/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['/identity/user-applications/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeUserApplicationTaskAction({taskId:taskId}))
    }

    loadTasks() {
        this.store.dispatch(findAssignedUserApplicationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedUserApplicationsAction({filter: '', page}));
    }

    ngOnDestroy() {
    }
}

