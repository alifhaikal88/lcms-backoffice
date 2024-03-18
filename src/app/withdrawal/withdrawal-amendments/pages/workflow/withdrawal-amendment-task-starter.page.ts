import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startWithdrawalAmendmentTaskAction
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {WithdrawalAmendmentTaskStarter} from "@app/shared/models/withdrawal-amendment-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-withdrawal-amendment-task-starter-page',
    templateUrl: './withdrawal-amendment-task-starter.page.html'
})

export class WithdrawalAmendmentTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            remarks: [null, Validators.required],
            withdrawal: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: WithdrawalAmendmentTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startWithdrawalAmendmentTaskAction(value));
    }
}
