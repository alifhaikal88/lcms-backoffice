import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startReferralTaskAction} from '@app/payment/referrals/store/referral.action';
import {ReferralTaskStarter} from "@app/shared/models/referral-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-referral-task-starter-page',
    templateUrl: './referral-task-starter.page.html'
})

export class ReferralTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            referralType: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ReferralTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startReferralTaskAction(value));
    }
}
