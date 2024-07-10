import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {
    startContributorAccountRolloverTaskAction
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action";
import {
    ContributorAccountRolloverTaskStarter
} from "@app/shared/models/contributor-account-rollover-task-starter.model";

@Component({
    selector:'contributor-account-rollover-inbox',
    templateUrl: './contributor-account-rollover-inbox.page.html',
})
export class ContributorAccountRolloverInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }

    onDraft(drafter:ContributorAccountRolloverTaskStarter) {
        this.store.dispatch(startContributorAccountRolloverTaskAction(drafter))
    }



}
