import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectUserTransferApplicationTask
} from '@app/identity/user-transfer-applications/store/user-transfer-application.selector';
import {UserTransferApplicationTaskSummary} from '@app/shared/models/user-transfer-application.model';
import {
    findUserTransferApplicationTaskByTaskIdAction
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';

@Component({
    selector: 'lcms-user-transfer-application-task-detail-page',
    template: `
        <lcms-user-transfer-application-task-page
            [userTransferApplicationTask]="userTransferApplicationTask$ | async">
        </lcms-user-transfer-application-task-page>
    `
})

export class UserTransferApplicationTaskDetailPage implements OnInit {
    userTransferApplicationTask$: Observable<UserTransferApplicationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.userTransferApplicationTask$ = this.store.pipe(select(selectUserTransferApplicationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findUserTransferApplicationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
