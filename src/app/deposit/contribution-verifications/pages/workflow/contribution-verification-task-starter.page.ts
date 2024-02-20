import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {ContributionVerificationTaskStarter} from "@app/shared/models/contribution-verification-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startContributionVerificationTaskAction
} from "@app/deposit/contribution-verifications/store/contributor-verification.action";

@Component({
    selector: 'lcms-contribution-verification-task-starter-page',
    templateUrl: './contribution-verification-task-starter.page.html'
})

export class ContributionVerificationTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            verificationCategory: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributionVerificationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributionVerificationTaskAction(value));

    }
}
