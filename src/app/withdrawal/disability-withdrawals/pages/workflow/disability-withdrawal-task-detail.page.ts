import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {DisabilityWithdrawalTaskSummary} from "@app/shared/models/disability-withdrawal.model";
import {
    selectDisabilityWithdrawalTask
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";
import {
    findDisabilityWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";

@Component({
    selector: 'lcms-disability-withdrawal-task-detail-page',
    template: `
        <lcms-disability-withdrawal-task-page
            [disabilityWithdrawalTask]="disabilityWithdrawalTask$ | async">
        </lcms-disability-withdrawal-task-page>
    `
})

export class DisabilityWithdrawalTaskDetailPage implements OnInit {
    disabilityWithdrawalTask$: Observable<DisabilityWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.disabilityWithdrawalTask$ = this.store.pipe(select(selectDisabilityWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findDisabilityWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
