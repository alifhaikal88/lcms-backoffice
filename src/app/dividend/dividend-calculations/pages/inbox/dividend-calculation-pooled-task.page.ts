import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectDividendCalculationPooledCountTask,
    selectDividendCalculationPooledTaskResult
} from '../../store/dividend-calculation.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {DividendCalculationTaskSummaryResult} from "@app/shared/models/dividend-calculation.model";
import {DividendModuleState} from "@app/dividend/dividend.state";
import {DividendService} from "@app/services/dividend.service";
import {
    countAssignedDividendCalculationAction,
    countPooledDividendCalculationAction,
    findPooledDividendCalculationsAction
} from "@app/dividend/dividend-calculations/store/dividend-calculation.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-pooled-task-page',
    templateUrl: './dividend-calculation-pooled-task.page.html',
})
export class DividendCalculationPooledTaskPage implements OnInit, OnDestroy {
    dividendCalculationPooledTaskResult$!: Observable<DividendCalculationTaskSummaryResult>;
    dividendCalculationPooledCountTask$!: Observable<number>;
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
        this.dividendCalculationPooledTaskResult$ = this.store.pipe(select(selectDividendCalculationPooledTaskResult));
        this.dividendCalculationPooledCountTask$ = this.store.pipe(select(selectDividendCalculationPooledCountTask));
        this.store.dispatch(findPooledDividendCalculationsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledDividendCalculationAction());
    }

    createTask() {
        this.router.navigate(['DividendCalculation/DividendCalculation-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['DividendCalculation/DividendCalculation-tasks/pooled', taskId]);
    }


    claimTask(taskId: string) {
        this.dividendService.claimDividendCalculationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDividendCalculationAction());
                this.store.dispatch(countPooledDividendCalculationAction());
            });
    }

    completeTask(taskId: string) {
        this.dividendService.completeDividendCalculationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledDividendCalculationAction());
                this.store.dispatch(countPooledDividendCalculationAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDividendCalculationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDividendCalculationsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

