import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {
    selectWithdrawalCancellationTask
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.selector';
import {WithdrawalCancellationTaskSummary} from '@app/shared/models/withdrawal-cancellation.model';
import {
    findWithdrawalCancellationTaskByTaskIdAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';

@Component({
    selector: 'lcms-withdrawal-cancellation-task-detail-page',
    template: `
        <lcms-withdrawal-cancellation-task-page
            [withdrawalCancellationTask]="withdrawalCancellationTask$ | async">
        </lcms-withdrawal-cancellation-task-page>
    `
})

export class WithdrawalCancellationTaskDetailPage implements OnInit {
    withdrawalCancellationTask$: Observable<WithdrawalCancellationTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.withdrawalCancellationTask$ = this.store.pipe(select(selectWithdrawalCancellationTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findWithdrawalCancellationTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
