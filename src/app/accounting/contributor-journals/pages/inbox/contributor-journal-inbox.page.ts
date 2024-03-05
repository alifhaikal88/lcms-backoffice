import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {startContributorJournalTaskAction} from "@app/accounting/contributor-journals/store/contributor-journal.action";
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";

@Component({
    selector:'contributor-journal-inbox',
    templateUrl: './contributor-journal-inbox.page.html',
})
export class ContributorJournalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }

    onDraft(drafter:ContributorJournalTaskStarter) {
        this.store.dispatch(startContributorJournalTaskAction(drafter))
    }



}
