import {Component} from '@angular/core';
import {FormBuilder} from "@angular/forms";
import {Store} from "@ngrx/store";
import {RegistryModuleState} from "@app/registry/registry.state";
import {ActivatedRoute, Router} from "@angular/router";
import {ConfirmationService} from "primeng/api";
import {RegistryService} from "@app/services/registry.service";

@Component({
    selector:'contribution-revision-workflow-inbox',
    templateUrl: './contribution-revision-workflow.page.html',
})
export class ContributionRevisionWorkflowPage {

    constructor(public fb: FormBuilder,
                public store: Store<RegistryModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public registryService: RegistryService) {
    }
}
