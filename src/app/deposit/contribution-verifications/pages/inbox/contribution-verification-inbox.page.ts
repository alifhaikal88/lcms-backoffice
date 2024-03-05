import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DepositService} from "@app/services/deposit.service";
import {ContributionVerificationTaskStarter} from "@app/shared/models/contribution-verification-task-starter.model";
import {
    startContributionVerificationTaskAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";

@Component({
    selector:'contribution-verification-inbox',
    templateUrl: './contribution-verification-inbox.page.html',
})
export class ContributionVerificationInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
    }

    onDraft(drafter:ContributionVerificationTaskStarter) {
        this.store.dispatch(startContributionVerificationTaskAction(drafter))
    }
}
