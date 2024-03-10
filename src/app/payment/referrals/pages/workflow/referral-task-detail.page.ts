import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectReferralTask} from '@app/payment/referrals/store/referral.selector';
import {ReferralTaskSummary} from '@app/shared/models/referral.model';
import {
    findReferralTaskByTaskIdAction
} from '@app/payment/referrals/store/referral.action';

@Component({
    selector: 'lcms-referral-task-detail-page',
    template: `
        <lcms-referral-task-page
            [referralTask]="referralTask$ | async">
        </lcms-referral-task-page>
    `
})

export class ReferralTaskDetailPage implements OnInit {
    referralTask$: Observable<ReferralTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.referralTask$ = this.store.pipe(select(selectReferralTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findReferralTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
