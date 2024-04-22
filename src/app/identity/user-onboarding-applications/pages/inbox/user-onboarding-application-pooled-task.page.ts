import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectUserOnboardingApplicationPooledTaskResult
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserOnboardingApplicationTaskSummaryResult} from '@app/shared/models/user-onboarding-application.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    completeUserOnboardingApplicationTaskAction,
    findPooledUserOnboardingApplicationsAction
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';
import {IdentityModuleState} from "@app/identity/identity.state";
import {IdentityService} from "@app/services/identity.service";

@UntilDestroy()
@Component({
    selector: 'lcms-user-onboarding-application-pooled-task-page',
    templateUrl: './user-onboarding-application-pooled-task.page.html',
})
export class UserOnboardingApplicationPooledTaskPage implements OnInit, OnDestroy {
    userOnboardingApplicationPooledTaskResult$!: Observable<UserOnboardingApplicationTaskSummaryResult>;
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
        this.userOnboardingApplicationPooledTaskResult$ = this.store.pipe(select(selectUserOnboardingApplicationPooledTaskResult));
        this.store.dispatch(findPooledUserOnboardingApplicationsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['/Identty/User-onboarding-applications/inboxpooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['/Identty/User-onboarding-applications/inboxpooled', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeUserOnboardingApplicationTaskAction({taskId: taskId}))
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledUserOnboardingApplicationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledUserOnboardingApplicationsAction({filter: this.keyword, page}));
    }

    ngOnDestroy() {
    }
}

