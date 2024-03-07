import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectDividendSimulationPooledCountTask,
    selectDividendSimulationPooledTaskResult
} from '../../store/dividend-simulation.selector';
import {UntilDestroy} from "@ngneat/until-destroy";
import {DividendSimulationTaskSummaryResult} from "@app/shared/models/dividend-simulation.model";
import {DividendModuleState} from "@app/dividend/dividend.state";
import {DividendService} from "@app/services/dividend.service";
import {
    countAssignedDividendSimulationAction,
    countPooledDividendSimulationAction,
    findPooledDividendSimulationsAction
} from "@app/dividend/dividend-simulations/store/dividend-simulation.action";
import {LIMIT} from "@app/app.constants";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-pooled-task-page',
    templateUrl: './dividend-simulation-pooled-task.page.html',
})
export class DividendSimulationPooledTaskPage implements OnInit, OnDestroy {

    title = 'Monthly Closing';
    dividendSimulationPooledTaskResult$!: Observable<DividendSimulationTaskSummaryResult>;
    dividendSimulationPooledCountTask$!: Observable<number>;
    totalRecords = 0;
    cols = [
        {field: 'referenceNo', header: 'No DividendSimulation Request', style: {class: 'col-1'}},
        {field: 'requestedDate', header: 'Requested Date', style: {class: 'col-1'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-1'}},
    ];
    cols2 = [
        {field: 'referenceNo', header: 'No DividendSimulation', style: {class: 'col-0-25'}},
        {field: 'createdDate', header: 'Tkh Permohonan', style: {class: 'col-0-25'}},
        {field: 'departmentCode', header: 'Jabatan', style: {class: 'col-0-25'}},
        {field: 'description', header: 'Description', style: {class: 'col-1'}},
        {field: 'flowState', header: 'Status', style: {class: 'col-0-25'}},
        {field: 'payableAmount', header: 'Jumlah (RM)', style: {class: 'col-0-25'}},
        {field: 'dueDate', header: 'Tkh Akhir', style: {class: 'col-0-25'}},
        {field: 'action', header: '', style: {class: 'col-0-25'}},
    ];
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
        this.dividendSimulationPooledTaskResult$ = this.store.pipe(select(selectDividendSimulationPooledTaskResult));
        this.dividendSimulationPooledCountTask$ = this.store.pipe(select(selectDividendSimulationPooledCountTask));
        this.store.dispatch(findPooledDividendSimulationsAction({filter: '', page: 1}));
        this.store.dispatch(countPooledDividendSimulationAction());
    }

    createTask() {
        this.router.navigate(['DividendSimulation/DividendSimulation-tasks/pooled/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['DividendSimulation/DividendSimulation-tasks/pooled', taskId]);
    }


    claimTask(taskId: string) {
        this.dividendService.claimDividendSimulationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countAssignedDividendSimulationAction());
                this.store.dispatch(countPooledDividendSimulationAction());
            });
    }

    completeTask(taskId: string) {
        this.dividendService.completeDividendSimulationTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.filterPoolData();
                this.store.dispatch(countPooledDividendSimulationAction());
                this.store.dispatch(countPooledDividendSimulationAction());
            });
    }

    resetForm() {
    }

    loadPooledTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPooledDividendSimulationsAction({filter: '', page}));
    }

    filterPoolData(page: number = 1) {
        this.keyword = this.searchForm.controls['filter'].value;
        this.store.dispatch(findPooledDividendSimulationsAction({filter: this.keyword, page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

