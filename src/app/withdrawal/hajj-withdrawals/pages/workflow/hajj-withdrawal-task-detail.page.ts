import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectHajjWithdrawalTask} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {HajjWithdrawalTaskSummary} from '@app/shared/models/hajj-withdrawal.model';
import {findHajjWithdrawalTaskByTaskIdAction} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';

@Component({
    selector: 'lcms-hajj-withdrawal-task-detail-page',
    template: `
        <lcms-hajj-withdrawal-workflow-page
            [hajjWithdrawalTask]="hajjWithdrawalTask$ | async">
        </lcms-hajj-withdrawal-workflow-page>
    `
})

export class HajjWithdrawalTaskDetailPage implements OnInit {
    hajjWithdrawalTask$: Observable<HajjWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.hajjWithdrawalTask$ = this.store.pipe(select(selectHajjWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findHajjWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
