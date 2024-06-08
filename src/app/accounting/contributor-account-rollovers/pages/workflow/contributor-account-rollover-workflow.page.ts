import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {AccountingService} from "@app/services/accounting.service";

@Component({
    selector:'contributor-account-rollover-workflow-inbox',
    templateUrl: './contributor-account-rollover-workflow.page.html',
})
export class ContributorAccountRolloverWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }
}
