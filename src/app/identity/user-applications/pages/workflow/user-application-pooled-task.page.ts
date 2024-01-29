import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectUserApplicationPooledCountTask,
    selectUserApplicationPooledTaskResult
} from '@app/identity/user-applications/store/user-application.selector';
import {LIMIT} from '@app/app.constants';
import {UserApplicationTaskSummaryResult} from '@app/shared/models/user-application.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    countPooledUserApplicationAction,
    findPooledUserApplicationsAction
} from '@app/identity/user-applications/store/user-application.action';
import {IdentityModuleState} from "@app/identity/identity.state";
import {IdentityService} from "@app/services/identity.service";

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-pooled-task-page',
    templateUrl: './user-application-pooled-task.page.html',
})
export class UserApplicationPooledTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Withdrawal';
    userApplicationPooledTaskResult$!: Observable<UserApplicationTaskSummaryResult>;
    userApplicationPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No UserApplication Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No UserApplication', style: {class: 'col-0-25'}},
        {field: 'createdDate', header: 'Tkh Permohonan', style: {class: 'col-0-25'}},
        {field: 'departmentCode', header: 'Jabatan', style: {class: 'col-0-25'}},
        {field: 'description', header: 'Keterangan', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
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
        this.userApplicationPooledTaskResult$ = this.store.pipe(select(selectUserApplicationPooledTaskResult));
        this.userApplicationPooledCountTask$ = this.store.pipe(select(selectUserApplicationPooledCountTask));
        this.store.dispatch(findPooledUserApplicationsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledUserApplicationAction());
    }

    createTask() {
        this.router.navigate(['UserApplication/UserApplication-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['UserApplication/UserApplication-tasks/pooled', taskId]);
    }

    completeTask(taskId: string) {
        this.identityService.completeUserApplicationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledUserApplicationAction());
                this.store.dispatch(countPooledUserApplicationAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledUserApplicationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledUserApplicationsAction({filter: this.keyword, page}));
    }

    ngOnDestroy() {
    }
}

