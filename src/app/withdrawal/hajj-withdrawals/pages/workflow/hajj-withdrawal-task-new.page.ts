import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {AppState} from '@app/core/core.state';
import {HajjWithdrawalTaskSummary} from '@app/shared/models/hajj-withdrawal.model';
import {selectHajjWithdrawalTask} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.selector';
import {newHajjWithdrawalTaskAction} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';

@Component({
    selector: 'lcms-hajj-withdrawal-task-new-page',
    template: `
        <lcms-hajj-withdrawal-workflow-page
            [hajjWithdrawalTask]="hajjWithdrawalTask$ | async">
        </lcms-hajj-withdrawal-workflow-page>
    `
})

export class HajjWithdrawalTaskNewPage implements OnInit {
    hajjWithdrawalTask$: Observable<HajjWithdrawalTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.hajjWithdrawalTask$ = this.store.pipe(select(selectHajjWithdrawalTask));
    }

    ngOnInit(): void {
        this.store.dispatch(newHajjWithdrawalTaskAction());
    }
}
