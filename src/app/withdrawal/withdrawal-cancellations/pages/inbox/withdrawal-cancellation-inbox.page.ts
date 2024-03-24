import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    startWithdrawalCancellationTaskAction
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action";
import {WithdrawalCancellationTaskStarter} from "@app/shared/models/withdrawal-cancellation-task-starter.model";

@Component({
    selector:'withdrawal-cancellation-inbox',
    templateUrl: './withdrawal-cancellation-inbox.page.html',
})
export class WithdrawalCancellationInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }

    onDraft(drafter:WithdrawalCancellationTaskStarter) {
        this.store.dispatch(startWithdrawalCancellationTaskAction(drafter))
    }



}
