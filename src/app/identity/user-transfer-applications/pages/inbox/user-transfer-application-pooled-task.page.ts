import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectUserTransferApplicationPooledTaskResult
} from '@app/identity/user-transfer-applications/store/user-transfer-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserTransferApplicationTaskSummaryResult} from '@app/shared/models/user-transfer-application.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    completeUserTransferApplicationTaskAction,
    findPooledUserTransferApplicationsAction
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';
import {IdentityModuleState} from "@app/identity/identity.state";
import {IdentityService} from "@app/services/identity.service";

@UntilDestroy()
@Component({
    selector: 'lcms-user-transfer-application-pooled-task-page',
    templateUrl: './user-transfer-application-pooled-task.page.html',
})
export class UserTransferApplicationPooledTaskPage implements OnInit, OnDestroy {
    userTransferApplicationPooledTaskResult$!: Observable<UserTransferApplicationTaskSummaryResult>;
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
        this.userTransferApplicationPooledTaskResult$ = this.store.pipe(select(selectUserTransferApplicationPooledTaskResult));
        this.store.dispatch(findPooledUserTransferApplicationsAction({filter: '', page: 1}));
    }

    createTask() {
        this.router.navigate(['/Identty/User-transfer-applications/inboxpooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['/Identty/User-transfer-applications/inboxpooled', taskId]);
    }

    completeTask(taskId: string) {
        this.store.dispatch(completeUserTransferApplicationTaskAction({taskId: taskId}))
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledUserTransferApplicationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledUserTransferApplicationsAction({filter: this.keyword, page}));
    }

    ngOnDestroy() {
    }
}

