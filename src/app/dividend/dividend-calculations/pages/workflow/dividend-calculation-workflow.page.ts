import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DividendModuleState} from "@app/dividend/dividend.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DividendService} from "@app/services/dividend.service";

@Component({
    selector:'dividend-calculation-workflow-page',
    templateUrl: './dividend-calculation-workflow.page.html',
})
export class DividendCalculationWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<DividendModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public dividendService: DividendService) {
    }
}
