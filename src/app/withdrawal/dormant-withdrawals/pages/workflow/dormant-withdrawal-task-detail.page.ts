import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {DormantWithdrawalTaskSummary} from "@app/shared/models/dormant-withdrawal.model";
import {selectDormantWithdrawalTask} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {
    findDormantWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";

@Component({
    selector: 'lcms-dormant-withdrawal-task-detail-page',
    template: `
        <lcms-dormant-withdrawal-task-page
            [dormantWithdrawalTask]="dormantWithdrawalTask$ | async">
        </lcms-dormant-withdrawal-task-page>
    `
})

export class DormantWithdrawalTaskDetailPage implements OnInit {
    dormantWithdrawalTask$: Observable<DormantWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.dormantWithdrawalTask$ = this.store.pipe(select(selectDormantWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findDormantWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
