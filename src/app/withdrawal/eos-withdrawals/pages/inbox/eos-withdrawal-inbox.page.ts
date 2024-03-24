import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {EosWithdrawalTaskStarter} from "@app/shared/models/eos-withdrawal-task-starter.model";
import {
    startEosWithdrawalTaskAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

@Component({
    selector:'eos-withdrawal-inbox',
    templateUrl: './eos-withdrawal-inbox.page.html',
})
export class EosWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:EosWithdrawalTaskStarter) {
        this.store.dispatch(startEosWithdrawalTaskAction(drafter))
    }
}
