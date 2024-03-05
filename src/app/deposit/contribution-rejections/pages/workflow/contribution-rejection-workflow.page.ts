import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DepositModuleState} from "@app/deposit/deposit.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DepositService} from "@app/services/deposit.service";

@Component({
    selector:'contribution-rejection-workflow-inbox',
    templateUrl: './contribution-rejection-workflow.page.html',
})
export class ContributionRejectionWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<DepositModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public depositService: DepositService) {
    }
}
