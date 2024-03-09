import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectDividendCalculationAssignedCountTask,
    selectDividendCalculationAssignedTaskResult,
} from '../../store/dividend-calculation.selector';
import {LIMIT} from '@app/app.constants';
import {DividendCalculationTaskSummaryResult} from '@app/shared/models/dividend-calculation.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DividendModuleState} from '@app/dividend/dividend.state';
import {DividendService} from '@app/services/dividend.service';
import {
    countAssignedDividendCalculationAction,
    countPooledDividendCalculationAction,
    findAssignedDividendCalculationsAction
} from '../../store/dividend-calculation.action';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-assigned-task-page',
    templateUrl: './dividend-calculation-assigned-task.page.html',
})
export class DividendCalculationAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Monthly Closing Request';
    dividendCalculationAssignedTaskResult$!: Observable<DividendCalculationTaskSummaryResult>;
    dividendCalculationAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<DividendModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public dividendService: DividendService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.dividendCalculationAssignedTaskResult$ = this.store.pipe(select(selectDividendCalculationAssignedTaskResult));
        this.dividendCalculationAssignedCountTask$ = this.store.pipe(select(selectDividendCalculationAssignedCountTask));
        this.store.dispatch(findAssignedDividendCalculationsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedDividendCalculationAction());
    }

    createTask() {
        this.router.navigate(['dividend/dividend-calculations/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['dividend/dividend-calculations/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.dividendService.completeDividendCalculationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedDividendCalculationAction());
                this.store.dispatch(countPooledDividendCalculationAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedDividendCalculationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedDividendCalculationsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

