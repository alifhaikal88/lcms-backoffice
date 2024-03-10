import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DividendModuleState} from "@app/dividend/dividend.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DividendService} from "@app/services/dividend.service";
import {
    startDividendCalculationTaskAction
} from "@app/dividend/dividend-calculations/store/dividend-calculation.action";
import {DividendCalculationTaskStarter} from "@app/shared/models/dividend-calculation-task-starter.model";

@Component({
    selector:'dividend-calculation-inbox',
    templateUrl: './dividend-calculation-inbox.page.html',
})
export class DividendCalculationInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<DividendModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public dividendService: DividendService) {
    }

    onDraft(drafter:DividendCalculationTaskStarter) {
        this.store.dispatch(startDividendCalculationTaskAction(drafter))
    }



}
