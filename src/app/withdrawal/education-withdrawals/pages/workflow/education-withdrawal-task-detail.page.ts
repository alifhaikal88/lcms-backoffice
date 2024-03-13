import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {EducationWithdrawalTaskSummary} from "@app/shared/models/education-withdrawal.model";
import {selectEducationWithdrawalTask} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";
import {
    findEducationWithdrawalTaskByTaskIdAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";

@Component({
    selector: 'lcms-education-withdrawal-task-detail-page',
    template: `
        <lcms-education-withdrawal-task-page
            [educationWithdrawalTask]="educationWithdrawalTask$ | async">
        </lcms-education-withdrawal-task-page>
    `
})

export class EducationWithdrawalTaskDetailPage implements OnInit {
    educationWithdrawalTask$: Observable<EducationWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.educationWithdrawalTask$ = this.store.pipe(select(selectEducationWithdrawalTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);
            this.store.dispatch(findEducationWithdrawalTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
