import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {ProgramWithdrawalTaskSummary} from "@app/shared/models/program-withdrawal.model";
import {
    selectProgramWithdrawalTask
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.selector";
import {
    findProgramWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

@Component({
    selector: 'lcms-program-withdrawal-task-detail-page',
    template: `
        <lcms-program-withdrawal-task-page
            [programWithdrawalTask]="programWithdrawalTask$ | async">
        </lcms-program-withdrawal-task-page>
    `
})

export class ProgramWithdrawalTaskDetailPage implements OnInit {
    programWithdrawalTask$: Observable<ProgramWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.programWithdrawalTask$ = this.store.pipe(select(selectProgramWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findProgramWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
