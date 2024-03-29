import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {VoluntaryWithdrawalTaskStarter} from "@app/shared/models/voluntary-withdrawal-task-starter.model";
import {
    startVoluntaryWithdrawalTaskAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";

@Component({
    selector:'voluntary-withdrawal-inbox',
    templateUrl: './voluntary-withdrawal-inbox.page.html',
})
export class VoluntaryWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:VoluntaryWithdrawalTaskStarter) {
        this.store.dispatch(startVoluntaryWithdrawalTaskAction(drafter))
    }
}
