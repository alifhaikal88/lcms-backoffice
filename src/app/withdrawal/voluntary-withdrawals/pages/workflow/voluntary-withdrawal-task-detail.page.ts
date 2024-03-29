import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {VoluntaryWithdrawalTaskSummary} from "@app/shared/models/voluntary-withdrawal.model";
import {selectVoluntaryWithdrawalTask} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {
    findVoluntaryWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";

@Component({
    selector: 'lcms-voluntary-withdrawal-task-detail-page',
    template: `
        <lcms-voluntary-withdrawal-task-page
            [voluntaryWithdrawalTask]="voluntaryWithdrawalTask$ | async">
        </lcms-voluntary-withdrawal-task-page>
    `
})

export class VoluntaryWithdrawalTaskDetailPage implements OnInit {
    voluntaryWithdrawalTask$: Observable<VoluntaryWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.voluntaryWithdrawalTask$ = this.store.pipe(select(selectVoluntaryWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findVoluntaryWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
