import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectYearlyClosingPooledTaskResult} from '../../store/yearly-closing.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {YearlyClosingTaskSummaryResult} from "@app/shared/models/yearly-closing.model";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";
import {
    countYearlyClosingTaskAction,
    findPooledYearlyClosingsAction
} from "@app/accounting/yearly-closings/store/yearly-closing.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-pooled-task-page',
    templateUrl: './yearly-closing-pooled-task.page.html',
})
export class YearlyClosingPooledTaskPage implements OnInit, OnDestroy {
    yearlyClosingPooledTaskResult$!: Observable<YearlyClosingTaskSummaryResult>;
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
        this.yearlyClosingPooledTaskResult$ = this.store.pipe(select(selectYearlyClosingPooledTaskResult));
        this.store.dispatch(findPooledYearlyClosingsAction({filter: '', limit:100, page: 1}));
    }

    createTask() {
        this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['accounting/yearly-closings/inbox/pooled', taskId]);
    }

    claimTask(taskId: string) {
        this.accountingService.claimYearlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countYearlyClosingTaskAction());
            });
    }

    completeTask(taskId: string) {
        this.accountingService.completeYearlyClosingTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countYearlyClosingTaskAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledYearlyClosingsAction({filter: '', limit:limit, page:page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledYearlyClosingsAction({filter: this.keyword, limit:100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

