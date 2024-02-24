import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectYearlyClosingTask} from '@app/accounting/yearly-closings/store/yearly-closing.selector';
import {YearlyClosingTaskSummary} from '@app/shared/models/yearly-closing.model';
import {findYearlyClosingTaskByTaskIdAction} from '@app/accounting/yearly-closings/store/yearly-closing.action';

@Component({
    selector: 'lcms-yearly-closing-task-detail-page',
    template: `
        <lcms-yearly-closing-task-page
            [yearlyClosingTask]="yearlyClosingTask$ | async">
        </lcms-yearly-closing-task-page>
    `
})

export class YearlyClosingTaskDetailPage implements OnInit {
    yearlyClosingTask$: Observable<YearlyClosingTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.yearlyClosingTask$ = this.store.pipe(select(selectYearlyClosingTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findYearlyClosingTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
