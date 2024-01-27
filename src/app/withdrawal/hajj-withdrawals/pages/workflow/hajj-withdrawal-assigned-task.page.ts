import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectHajjWithdrawalAssignedCountTask,
    selectHajjWithdrawalAssignedTaskResult,
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {LIMIT} from '@app/app.constants';
import {HajjWithdrawalTaskSummaryResult} from '@app/shared/models/hajj-withdrawal.model';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {RegistryModuleState} from '@app/withdrawal/registry.state';
import {RegistryService} from '@app/services/registry.service';
import {
    countAssignedHajjWithdrawalAction, countPooledHajjWithdrawalAction,
    findAssignedHajjWithdrawalsAction, findPooledHajjWithdrawalsAction
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';

@UntilDestroy()
@Component({
    selector: 'lcms-hajj-withdrawal-assigned-task-page',
    templateUrl: './hajj-withdrawal-assigned-task.page.html',
})
export class HajjWithdrawalAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Withdrawal Request';
    hajjWithdrawalAssignedTaskResult$!: Observable<HajjWithdrawalTaskSummaryResult>;
    hajjWithdrawalAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<RegistryModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public registryService: RegistryService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.hajjWithdrawalAssignedTaskResult$ = this.store.pipe(select(selectHajjWithdrawalAssignedTaskResult));
        this.hajjWithdrawalAssignedCountTask$ = this.store.pipe(select(selectHajjWithdrawalAssignedCountTask));
        this.store.dispatch(findAssignedHajjWithdrawalsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedHajjWithdrawalAction());
    }

    createTask() {
        this.router.navigate(['withdrawal/hajj-withdrawals/task/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['withdrawal/hajj-withdrawals/task', taskId]);
    }

    completeTask(taskId: string) {
        this.registryService.completeHajjWithdrawalTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedHajjWithdrawalAction());
                this.store.dispatch(countPooledHajjWithdrawalAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedHajjWithdrawalsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedHajjWithdrawalsAction({filter: '', page}));
    }
    ngOnDestroy() {
    }
}

