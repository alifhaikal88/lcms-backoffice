import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectUserApplicationAssignedCountTask,
    selectUserApplicationAssignedTaskResult,
} from '@app/identity/user-applications/store/user-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserApplicationTaskSummaryResult} from '@app/shared/models/user-application.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {IdentityModuleState} from '@app/identity/identity.state';
import {IdentityService} from '@app/services/identity.service';
import {
    countAssignedUserApplicationAction, countPooledUserApplicationAction,
    findAssignedUserApplicationsAction, findPooledUserApplicationsAction
} from '@app/identity/user-applications/store/user-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-assigned-task-page',
    templateUrl: './user-application-assigned-task.page.html',
})
export class UserApplicationAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Withdrawal Request';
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
        this.userApplicationAssignedCountTask$ = this.store.pipe(select(selectUserApplicationAssignedCountTask));
        this.store.dispatch(findAssignedUserApplicationsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedUserApplicationAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/user-applications/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/user-applications/task', taskId]);
    }

    completeTask(taskId: string) {
        this.identityService.completeUserApplicationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedUserApplicationAction());
                this.store.dispatch(countPooledUserApplicationAction());
            });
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

