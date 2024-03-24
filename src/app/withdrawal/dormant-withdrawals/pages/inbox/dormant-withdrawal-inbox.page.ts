import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {DormantWithdrawalTaskStarter} from "@app/shared/models/dormant-withdrawal-task-starter.model";
import {
    startDormantWithdrawalTaskAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";

@Component({
    selector:'dormant-withdrawal-inbox',
    templateUrl: './dormant-withdrawal-inbox.page.html',
})
export class DormantWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:DormantWithdrawalTaskStarter) {
        this.store.dispatch(startDormantWithdrawalTaskAction(drafter))
    }
}
