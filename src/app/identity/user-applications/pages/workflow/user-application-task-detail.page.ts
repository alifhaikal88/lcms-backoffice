import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectUserApplicationTask} from '@app/identity/user-applications/store/user-application.selector';
import {UserApplicationTaskSummary} from '@app/shared/models/user-application.model';
import {findUserApplicationTaskByTaskIdAction} from '@app/identity/user-applications/store/user-application.action';

@Component({
    selector: 'lcms-user-application-task-detail-page',
    template: `
        <lcms-user-application-workflow-page
            [userApplicationTask]="userApplicationTask$ | async">
        </lcms-user-application-workflow-page>
    `
})

export class UserApplicationTaskDetailPage implements OnInit {
    userApplicationTask$: Observable<UserApplicationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.userApplicationTask$ = this.store.pipe(select(selectUserApplicationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findUserApplicationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
