import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {DeathWithdrawalTaskStarter} from "@app/shared/models/death-withdrawal-task-starter.model";
import {
    startDeathWithdrawalTaskAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";

@Component({
    selector:'death-withdrawal-inbox',
    templateUrl: './death-withdrawal-inbox.page.html',
})
export class DeathWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:DeathWithdrawalTaskStarter) {
        this.store.dispatch(startDeathWithdrawalTaskAction(drafter))
    }
}
