import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {skip} from 'rxjs/operators';
import {AppState} from '@app/core/core.state';
import {selectPartnerGarnishmentTask} from '@app/payment/partner-garnishments/store/partner-garnishment.selector';
import {PartnerGarnishmentTaskSummary} from '@app/shared/models/partner-garnishment.model';
import {
    findPartnerGarnishmentTaskByTaskIdAction
} from '@app/payment/partner-garnishments/store/partner-garnishment.action';

@Component({
    selector: 'lcms-partner-garnishment-task-detail-page',
    template: `
        <lcms-partner-garnishment-task-page
            [partnerGarnishmentTask]="partnerGarnishmentTask$ | async">
        </lcms-partner-garnishment-task-page>
    `
})

export class PartnerGarnishmentTaskDetailPage implements OnInit {
    partnerGarnishmentTask$: Observable<PartnerGarnishmentTaskSummary>;

    constructor(public route: ActivatedRoute,
                public store: Store<AppState>) {
        this.partnerGarnishmentTask$ = this.store.pipe(select(selectPartnerGarnishmentTask), skip(1));
    }

    ngOnInit(): void {
        this.route.params.subscribe((params) => {
            const taskId = params['taskId'];
            console.log(`taskId ${taskId}`);

            this.store.dispatch(findPartnerGarnishmentTaskByTaskIdAction({taskId: taskId}));
        });
    }
}
