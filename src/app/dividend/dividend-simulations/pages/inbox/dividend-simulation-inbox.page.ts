import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {DividendModuleState} from "@app/dividend/dividend.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {DividendService} from "@app/services/dividend.service";
import {startDividendSimulationTaskAction} from "@app/dividend/dividend-simulations/store/dividend-simulation.action";
import {DividendSimulationTaskStarter} from "@app/shared/models/dividend-simulation-task-starter.model";

@Component({
    selector:'dividend-simulation-inbox',
    templateUrl: './dividend-simulation-inbox.page.html',
})
export class DividendSimulationInboxPage {
    displayDrafter:boolean = false;

    constructor(public fb: FormBuilder,
                public store: Store<DividendModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public dividendService: DividendService) {
    }

    onDraft(drafter:DividendSimulationTaskStarter) {
        this.store.dispatch(startDividendSimulationTaskAction(drafter))
    }



}
