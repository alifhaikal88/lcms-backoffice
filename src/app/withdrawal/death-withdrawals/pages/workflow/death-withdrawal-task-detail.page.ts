import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {DeathWithdrawalTaskSummary} from "@app/shared/models/death-withdrawal.model";
import {selectDeathWithdrawalTask} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.selector";
import {
    findDeathWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";

@Component({
    selector: 'lcms-death-withdrawal-task-detail-page',
    template: `
        <lcms-death-withdrawal-task-page
            [deathWithdrawalTask]="deathWithdrawalTask$ | async">
        </lcms-death-withdrawal-task-page>
    `
})

export class DeathWithdrawalTaskDetailPage implements OnInit {
    deathWithdrawalTask$: Observable<DeathWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.deathWithdrawalTask$ = this.store.pipe(select(selectDeathWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findDeathWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
