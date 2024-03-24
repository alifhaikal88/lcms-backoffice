import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {WithdrawalModuleState} from "@app/withdrawal/withdrawal.state";
import {WithdrawalService} from "@app/services/withdrawal.service";

@Component({
    selector:'withdrawal-cancellation-workflow-inbox',
    templateUrl: './withdrawal-cancellation-workflow.page.html',
})
export class WithdrawalCancellationWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<WithdrawalModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public withdrawalService: WithdrawalService) {
    }
}
