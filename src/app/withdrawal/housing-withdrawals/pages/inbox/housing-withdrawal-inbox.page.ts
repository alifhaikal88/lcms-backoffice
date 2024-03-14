import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {HousingWithdrawalTaskStarter} from "@app/shared/models/housing-withdrawal-task-starter.model";
import {startHousingWithdrawalTaskAction} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";

@Component({
    selector:'housing-withdrawal-inbox',
    templateUrl: './housing-withdrawal-inbox.page.html',
})
export class HousingWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:HousingWithdrawalTaskStarter) {
        this.store.dispatch(startHousingWithdrawalTaskAction(drafter))
    }
}
