import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {
    startContributorAccountJournalTaskAction
} from "@app/accounting/contributor-account-journals/store/contributor-account-journal.action";
import {ContributorAccountJournalTaskStarter} from "@app/shared/models/contributor-account-journal-task-starter.model";

@Component({
    selector:'contributor-account-journal-inbox',
    templateUrl: './contributor-account-journal-inbox.page.html',
})
export class ContributorAccountJournalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }

    onDraft(drafter:ContributorAccountJournalTaskStarter) {
        this.store.dispatch(startContributorAccountJournalTaskAction(drafter))
    }



}
