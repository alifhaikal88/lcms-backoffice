import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {GazetteDeclarationTaskStarter} from "@app/shared/models/gazette-declaration-task-starter.model";
import {startGazetteDeclarationTaskAction} from "@app/accounting/gazette-declarations/store/gazette-declaration.action";

@Component({
    selector:'gazette-declaration-inbox',
    templateUrl: './gazette-declaration-inbox.page.html',
})
export class GazetteDeclarationInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: AccountingService) {
    }

    onDraft(drafter:GazetteDeclarationTaskStarter) {
        this.store.dispatch(startGazetteDeclarationTaskAction(drafter))
    }
}
