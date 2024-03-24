import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {EosWithdrawalTaskSummary} from "@app/shared/models/eos-withdrawal.model";
import {selectEosWithdrawalTask} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.selector";
import {
    findEosWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

@Component({
    selector: 'lcms-eos-withdrawal-task-detail-page',
    template: `
        <lcms-eos-withdrawal-task-page
            [eosWithdrawalTask]="eosWithdrawalTask$ | async">
        </lcms-eos-withdrawal-task-page>
    `
})

export class EosWithdrawalTaskDetailPage implements OnInit {
    eosWithdrawalTask$: Observable<EosWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.eosWithdrawalTask$ = this.store.pipe(select(selectEosWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findEosWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
