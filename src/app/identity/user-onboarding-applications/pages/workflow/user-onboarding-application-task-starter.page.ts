import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    UserOnboardingApplicationTaskStarter
} from "@app/shared/models/user-onboarding-application-task-starter.model";
import {
    startUserOnboardingApplicationTaskAction
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.action";

@Component({
    selector: 'lcms-user-onboarding-application-task-starter-page',
    templateUrl: './user-onboarding-application-task-starter.page.html'
})
export class UserOnboardingApplicationTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            name: [null, Validators.required],
            email: [null, Validators.required],
            department: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: UserOnboardingApplicationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startUserOnboardingApplicationTaskAction(value));
    }
}
