import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    startWithdrawalAmendmentTaskAction
} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action";
import {WithdrawalAmendmentTaskStarter} from "@app/shared/models/withdrawal-amendment-task-starter.model";

@Component({
    selector:'withdrawal-amendment-inbox',
    templateUrl: './withdrawal-amendment-inbox.page.html',
})
export class WithdrawalAmendmentInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:WithdrawalAmendmentTaskStarter) {
        this.store.dispatch(startWithdrawalAmendmentTaskAction(drafter))
    }



}
