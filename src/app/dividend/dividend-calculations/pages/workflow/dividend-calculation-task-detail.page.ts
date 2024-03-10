import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectDividendCalculationTask} from '@app/dividend/dividend-calculations/store/dividend-calculation.selector';
import {DividendCalculationTaskSummary} from '@app/shared/models/dividend-calculation.model';
import {
    findDividendCalculationTaskByTaskIdAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';

@Component({
    selector: 'lcms-dividend-calculation-task-detail-page',
    template: `
        <lcms-dividend-calculation-task-page
            [dividendCalculationTask]="dividendCalculationTask$ | async">
        </lcms-dividend-calculation-task-page>
    `
})

export class DividendCalculationTaskDetailPage implements OnInit {
    dividendCalculationTask$: Observable<DividendCalculationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.dividendCalculationTask$ = this.store.pipe(select(selectDividendCalculationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findDividendCalculationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
