import { Component } from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {
    startProgramWithdrawalTaskAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

@Component({
    selector:'program-withdrawal-inbox',
    templateUrl: './program-withdrawal-inbox.page.html',
})
export class ProgramWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:ProgramWithdrawalTaskStarter) {
        this.store.dispatch(startProgramWithdrawalTaskAction(drafter))
    }
}
