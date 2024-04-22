import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
    selectUserOnboardingApplicationAssignedTaskResult,
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserOnboardingApplicationTaskSummaryResult} from '@app/shared/models/user-onboarding-application.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {IdentityModuleState} from '@app/identity/identity.state';
import {IdentityService} from '@app/services/identity.service';
import {
    completeUserOnboardingApplicationTaskAction,
    findAssignedUserOnboardingApplicationsAction
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-onboarding-application-assigned-task-page',
    templateUrl: './user-onboarding-application-assigned-task.page.html',
})
export class UserOnboardingApplicationAssignedTaskPage implements OnInit, OnDestroy {
    userOnboardingApplicationAssignedTaskResult$!: Observable<UserOnboardingApplicationTaskSummaryResult>;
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
        this.userOnboardingApplicationAssignedTaskResult$ = this.store.pipe(select(selectUserOnboardingApplicationAssignedTaskResult));
        this.store.dispatch(findAssignedUserOnboardingApplicationsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['/identity/user-onboarding-applications/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['/identity/user-onboarding-applications/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeUserOnboardingApplicationTaskAction({taskId:taskId}))
    }

    loadTasks() {
        this.store.dispatch(findAssignedUserOnboardingApplicationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedUserOnboardingApplicationsAction({filter: '', page}));
    }

    ngOnDestroy() {
    }
}

