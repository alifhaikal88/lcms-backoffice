import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {HousingWithdrawalTaskSummary} from "@app/shared/models/housing-withdrawal.model";
import {selectHousingWithdrawalTask} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {
    findHousingWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";

@Component({
    selector: 'lcms-housing-withdrawal-task-detail-page',
    template: `
        <lcms-housing-withdrawal-task-page
            [housingWithdrawalTask]="housingWithdrawalTask$ | async">
        </lcms-housing-withdrawal-task-page>
    `
})

export class HousingWithdrawalTaskDetailPage implements OnInit {
    housingWithdrawalTask$: Observable<HousingWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.housingWithdrawalTask$ = this.store.pipe(select(selectHousingWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findHousingWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
