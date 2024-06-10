import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {DisabilityWithdrawalTaskStarter} from "@app/shared/models/disability-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startDisabilityWithdrawalTaskAction
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";

@Component({
    selector: 'lcms-disability-withdrawal-task-starter-page',
    templateUrl: './disability-withdrawal-task-starter.page.html'
})
export class DisabilityWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryNo: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            terminationDate: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: DisabilityWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startDisabilityWithdrawalTaskAction(value));

    }
}
