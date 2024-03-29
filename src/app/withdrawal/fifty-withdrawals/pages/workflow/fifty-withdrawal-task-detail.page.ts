import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {FiftyWithdrawalTaskSummary} from "@app/shared/models/fifty-withdrawal.model";
import {selectFiftyWithdrawalTask} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.selector";
import {
    findFiftyWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";

@Component({
    selector: 'lcms-fifty-withdrawal-task-detail-page',
    template: `
        <lcms-fifty-withdrawal-task-page
            [fiftyWithdrawalTask]="fiftyWithdrawalTask$ | async">
        </lcms-fifty-withdrawal-task-page>
    `
})

export class FiftyWithdrawalTaskDetailPage implements OnInit {
    fiftyWithdrawalTask$: Observable<FiftyWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.fiftyWithdrawalTask$ = this.store.pipe(select(selectFiftyWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findFiftyWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
