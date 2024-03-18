import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {EducationWithdrawalTaskStarter} from "@app/shared/models/education-withdrawal-task-starter.model";
import {
    startEducationWithdrawalTaskAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";

@Component({
    selector:'education-withdrawal-inbox',
    templateUrl: './education-withdrawal-inbox.page.html',
})
export class EducationWithdrawalInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:EducationWithdrawalTaskStarter) {
        this.store.dispatch(startEducationWithdrawalTaskAction(drafter))
    }
}
