import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {FiftyWithdrawalTaskStarter} from "@app/shared/models/fifty-withdrawal-task-starter.model";
import {
    startFiftyWithdrawalTaskAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";

@Component({
    selector:'fifty-withdrawal-inbox',
    templateUrl: './fifty-withdrawal-inbox.page.html',
})
export class FiftyWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:FiftyWithdrawalTaskStarter) {
        this.store.dispatch(startFiftyWithdrawalTaskAction(drafter))
    }
}
