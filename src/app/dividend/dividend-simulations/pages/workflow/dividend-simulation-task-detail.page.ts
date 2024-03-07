import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectDividendSimulationTask} from '@app/dividend/dividend-simulations/store/dividend-simulation.selector';
import {DividendSimulationTaskSummary} from '@app/shared/models/dividend-simulation.model';
import {findDividendSimulationTaskByTaskIdAction} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';

@Component({
    selector: 'lcms-dividend-simulation-task-detail-page',
    template: `
        <lcms-dividend-simulation-task-page
            [dividendSimulationTask]="dividendSimulationTask$ | async">
        </lcms-dividend-simulation-task-page>
    `
})

export class DividendSimulationTaskDetailPage implements OnInit {
    dividendSimulationTask$: Observable<DividendSimulationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.dividendSimulationTask$ = this.store.pipe(select(selectDividendSimulationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findDividendSimulationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
