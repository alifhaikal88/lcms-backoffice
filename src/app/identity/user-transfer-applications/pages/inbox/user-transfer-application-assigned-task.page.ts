import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {
    selectUserTransferApplicationAssignedTaskResult,
} from '@app/identity/user-transfer-applications/store/user-transfer-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserTransferApplicationTaskSummaryResult} from '@app/shared/models/user-transfer-application.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {IdentityModuleState} from '@app/identity/identity.state';
import {IdentityService} from '@app/services/identity.service';
import {
    completeUserTransferApplicationTaskAction,
    findAssignedUserTransferApplicationsAction
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-transfer-application-assigned-task-page',
    templateUrl: './user-transfer-application-assigned-task.page.html',
})
export class UserTransferApplicationAssignedTaskPage implements OnInit, OnDestroy {
    userTransferApplicationAssignedTaskResult$!: Observable<UserTransferApplicationTaskSummaryResult>;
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
        this.userTransferApplicationAssignedTaskResult$ = this.store.pipe(select(selectUserTransferApplicationAssignedTaskResult));
        this.store.dispatch(findAssignedUserTransferApplicationsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['/identity/user-transfer-applications/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['/identity/user-transfer-applications/task', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeUserTransferApplicationTaskAction({taskId:taskId}))
    }

    loadTasks() {
        this.store.dispatch(findAssignedUserTransferApplicationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedUserTransferApplicationsAction({filter: '', page}));
    }

    ngOnDestroy() {
    }
}

