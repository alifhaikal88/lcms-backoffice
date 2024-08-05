import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startSingleContributionRevisionTaskAction
} from "@app/registry/contribution-revisions/store/contribution-revision.action";
import {ContributionRevisionTaskStarter} from "@app/shared/models/contribution-revision-task-starter.model";

@Component({
    selector: 'lcms-contribution-revision-task-starter-page',
    templateUrl: './contribution-revision-task-starter.page.html'
})

export class ContributionRevisionTaskStarterPage implements OnInit {
    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryNo: [null, Validators.required],
            contributionAmount: [0.00, Validators.required],
            description: [null, Validators.required],
            revisionType: [null, Validators.required],
            revisionAction: [null, Validators.required],
        });
    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributionRevisionTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startSingleContributionRevisionTaskAction(value));
    }
}
