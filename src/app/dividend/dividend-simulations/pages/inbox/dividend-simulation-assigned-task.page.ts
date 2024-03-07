import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectDividendSimulationAssignedCountTask,
    selectDividendSimulationAssignedTaskResult,
} from '../../store/dividend-simulation.selector';
import {LIMIT} from '@app/app.constants';
import {DividendSimulationTaskSummaryResult} from '@app/shared/models/dividend-simulation.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {DividendModuleState} from '@app/dividend/dividend.state';
import {DividendService} from '@app/services/dividend.service';
import {
    countAssignedDividendSimulationAction,
    countPooledDividendSimulationAction,
    findAssignedDividendSimulationsAction
} from '../../store/dividend-simulation.action';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-assigned-task-page',
    templateUrl: './dividend-simulation-assigned-task.page.html',
})
export class DividendSimulationAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Monthly Closing Request';
    dividendSimulationAssignedTaskResult$!: Observable<DividendSimulationTaskSummaryResult>;
    dividendSimulationAssignedCountTask$!: Observable<number>;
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
        this.dividendSimulationAssignedTaskResult$ = this.store.pipe(select(selectDividendSimulationAssignedTaskResult));
        this.dividendSimulationAssignedCountTask$ = this.store.pipe(select(selectDividendSimulationAssignedCountTask));
        this.store.dispatch(findAssignedDividendSimulationsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedDividendSimulationAction());
    }

    createTask() {
        this.router.navigate(['dividend/dividend-simulations/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['dividend/dividend-simulations/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.dividendService.completeDividendSimulationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedDividendSimulationAction());
                this.store.dispatch(countPooledDividendSimulationAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedDividendSimulationsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedDividendSimulationsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

