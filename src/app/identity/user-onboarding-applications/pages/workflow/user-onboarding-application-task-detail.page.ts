import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectUserOnboardingApplicationTask
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.selector';
import {UserOnboardingApplicationTaskSummary} from '@app/shared/models/user-onboarding-application.model';
import {
    findUserOnboardingApplicationTaskByTaskIdAction
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';

@Component({
    selector: 'lcms-user-onboarding-application-task-detail-page',
    template: `
        <lcms-user-onboarding-application-task-page
            [userOnboardingApplicationTask]="userOnboardingApplicationTask$ | async">
        </lcms-user-onboarding-application-task-page>
    `
})

export class UserOnboardingApplicationTaskDetailPage implements OnInit {
    userOnboardingApplicationTask$: Observable<UserOnboardingApplicationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.userOnboardingApplicationTask$ = this.store.pipe(select(selectUserOnboardingApplicationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findUserOnboardingApplicationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
