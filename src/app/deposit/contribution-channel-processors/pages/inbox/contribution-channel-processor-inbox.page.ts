import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DepositService} from "@app/services/deposit.service";
import {
    ContributionChannelProcessorTaskStarter
} from "@app/shared/models/contribution-channel-processor-task-starter.model";
import {
    startContributionChannelProcessorTaskAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";

@Component({
    selector:'contribution-channel-processor-inbox',
    templateUrl: './contribution-channel-processor-inbox.page.html',
})
export class ContributionChannelProcessorInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
    }

    onDraft(drafter:ContributionChannelProcessorTaskStarter) {
        this.store.dispatch(startContributionChannelProcessorTaskAction(drafter))
    }
}
