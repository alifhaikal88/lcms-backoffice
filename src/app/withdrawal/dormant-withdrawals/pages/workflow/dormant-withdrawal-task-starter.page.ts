import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {DormantWithdrawalTaskStarter} from "@app/shared/models/dormant-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startDormantWithdrawalTaskAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";

@Component({
    selector: 'lcms-dormant-withdrawal-task-starter-page',
    templateUrl: './dormant-withdrawal-task-starter.page.html'
})
export class DormantWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryId: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            terminationDate: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: DormantWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startDormantWithdrawalTaskAction(value));

    }
}
