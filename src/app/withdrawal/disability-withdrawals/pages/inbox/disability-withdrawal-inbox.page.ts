import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {DisabilityWithdrawalTaskStarter} from "@app/shared/models/disability-withdrawal-task-starter.model";
import {
    startDisabilityWithdrawalTaskAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";

@Component({
    selector:'disability-withdrawal-inbox',
    templateUrl: './disability-withdrawal-inbox.page.html',
})
export class DisabilityWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:DisabilityWithdrawalTaskStarter) {
        this.store.dispatch(startDisabilityWithdrawalTaskAction(drafter))
    }
}
