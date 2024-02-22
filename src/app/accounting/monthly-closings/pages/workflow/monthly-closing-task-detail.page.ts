import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectMonthlyClosingTask} from '@app/accounting/monthly-closings/store/monthly-closing.selector';
import {MonthlyClosingTaskSummary} from '@app/shared/models/monthly-closing.model';
import {findMonthlyClosingTaskByTaskIdAction} from '@app/accounting/monthly-closings/store/monthly-closing.action';

@Component({
    selector: 'lcms-monthly-closing-task-detail-page',
    template: `
        <lcms-monthly-closing-task-page
            [monthlyClosingTask]="monthlyClosingTask$ | async">
        </lcms-monthly-closing-task-page>
    `
})

export class MonthlyClosingTaskDetailPage implements OnInit {
    monthlyClosingTask$: Observable<MonthlyClosingTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.monthlyClosingTask$ = this.store.pipe(select(selectMonthlyClosingTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findMonthlyClosingTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
