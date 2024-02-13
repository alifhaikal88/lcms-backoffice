import { Component } from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {RegistryModuleState} from "@app/registry/registry.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {RegistryService} from "@app/services/registry.service";
import {ContributionJournalDrafter} from "@app/shared/models/contribution-journal-drafter.model";
import {startContributorJournalTaskAction} from "@app/registry/contributor-journals/store/contributor-journal.action";
import {ContributorJournalTaskStarter} from "@app/shared/models/contributor-journal-task-starter.model";

@Component({
    templateUrl: './contributor-journal-inbox.page.html',
})
export class ContributorJournalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<RegistryModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public registryService: RegistryService) {
    }

    onDraft(drafter:ContributorJournalTaskStarter) {
        this.store.dispatch(startContributorJournalTaskAction(drafter))
    }



}
