import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {startMonthlyClosingTaskAction} from "@app/accounting/monthly-closings/store/monthly-closing.action";
import {MonthlyClosingTaskStarter} from "@app/shared/models/monthly-closing-task-starter.model";

@Component({
    selector:'monthly-closing-inbox',
    templateUrl: './monthly-closing-inbox.page.html',
})
export class MonthlyClosingInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }

    onDraft(drafter:MonthlyClosingTaskStarter) {
        this.store.dispatch(startMonthlyClosingTaskAction(drafter))
    }



}
