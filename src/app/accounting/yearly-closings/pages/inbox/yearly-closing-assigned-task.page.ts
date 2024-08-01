import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectYearlyClosingAssignedTaskResult,} from '../../store/yearly-closing.selector';
import {LIMIT} from '@app/app.constants';
import {YearlyClosingTaskSummaryResult} from '@app/shared/models/yearly-closing.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {AccountingModuleState} from '@app/accounting/accounting.state';
import {AccountingService} from '@app/services/accounting.service';
import {countYearlyClosingTaskAction, findAssignedYearlyClosingsAction} from '../../store/yearly-closing.action';

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-assigned-task-page',
    templateUrl: './yearly-closing-assigned-task.page.html',
})
export class YearlyClosingAssignedTaskPage implements OnInit, OnDestroy {
    yearlyClosingAssignedTaskResult$!: Observable<YearlyClosingTaskSummaryResult>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.yearlyClosingAssignedTaskResult$ = this.store.pipe(select(selectYearlyClosingAssignedTaskResult));
        this.store.dispatch(findAssignedYearlyClosingsAction({filter: '', limit:100, page: 1}));
    }

    createTask() {
        this.router.navigate(['accounting/yearly-closings/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/yearly-closings/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.accountingService.completeYearlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countYearlyClosingTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedYearlyClosingsAction({filter: '', limit:100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedYearlyClosingsAction({filter: '', limit:limit, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

