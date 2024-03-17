import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectWithdrawalAmendmentTask} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.selector';
import {WithdrawalAmendmentTaskSummary} from '@app/shared/models/withdrawal-amendment.model';
import {
    findWithdrawalAmendmentTaskByTaskIdAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';

@Component({
    selector: 'lcms-withdrawal-amendment-task-detail-page',
    template: `
        <lcms-withdrawal-amendment-task-page
            [withdrawalAmendmentTask]="withdrawalAmendmentTask$ | async">
        </lcms-withdrawal-amendment-task-page>
    `
})

export class WithdrawalAmendmentTaskDetailPage implements OnInit {
    withdrawalAmendmentTask$: Observable<WithdrawalAmendmentTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.withdrawalAmendmentTask$ = this.store.pipe(select(selectWithdrawalAmendmentTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findWithdrawalAmendmentTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
