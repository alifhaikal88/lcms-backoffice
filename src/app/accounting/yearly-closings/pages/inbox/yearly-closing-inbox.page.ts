import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {AccountingModuleState} from "@app/accounting/accounting.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {AccountingService} from "@app/services/accounting.service";
import {startYearlyClosingTaskAction} from "@app/accounting/yearly-closings/store/yearly-closing.action";
import {YearlyClosingTaskStarter} from "@app/shared/models/yearly-closing-task-starter.model";

@Component({
    selector:'yearly-closing-inbox',
    templateUrl: './yearly-closing-inbox.page.html',
})
export class YearlyClosingInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<AccountingModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public accountingService: AccountingService) {
    }

    onDraft(drafter:YearlyClosingTaskStarter) {
        this.store.dispatch(startYearlyClosingTaskAction(drafter))
    }



}
