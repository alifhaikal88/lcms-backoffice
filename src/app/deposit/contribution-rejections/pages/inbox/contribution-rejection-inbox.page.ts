import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DepositService} from "@app/services/deposit.service";
import {ContributionRejectionTaskStarter} from "@app/shared/models/contribution-rejection-task-starter.model";
import {
    startContributionRejectionTaskAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";

@Component({
    selector:'contribution-rejection-inbox',
    templateUrl: './contribution-rejection-inbox.page.html',
})
export class ContributionRejectionInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
    }

    onDraft(drafter:ContributionRejectionTaskStarter) {
        this.store.dispatch(startContributionRejectionTaskAction(drafter))
    }
}
