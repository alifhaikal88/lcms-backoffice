import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startContributorAccountRolloverTaskAction
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {
    ContributorAccountRolloverTaskStarter
} from "@app/shared/models/contributor-account-rollover-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ContributorAccountRolloverCategory} from "@app/shared/models/contributor-account-rollover-category.enum";

@Component({
    selector: 'lcms-contributor-account-rollover-task-starter-page',
    templateUrl: './contributor-account-rollover-task-starter.page.html'
})

export class ContributorAccountRolloverTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            contributor: [null, Validators.required],
            source: [null, Validators.required],
            target: [null, Validators.required],
            rolloverCategory: [ContributorAccountRolloverCategory.CLOSING_ACCOUNT, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributorAccountRolloverTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributorAccountRolloverTaskAction(value));
    }
}
