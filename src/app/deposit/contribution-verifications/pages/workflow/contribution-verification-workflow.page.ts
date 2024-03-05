import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DepositService} from "@app/services/deposit.service";

@Component({
    selector:'contribution-verification-workflow-inbox',
    templateUrl: './contribution-verification-workflow.page.html',
})
export class ContributionVerificationWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
    }
}
