import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {DeathWithdrawalTaskStarter} from "@app/shared/models/death-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startDeathWithdrawalTaskAction
} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.action";

@Component({
    selector: 'lcms-death-withdrawal-task-starter-page',
    templateUrl: './death-withdrawal-task-starter.page.html'
})
export class DeathWithdrawalTaskStarterPage implements OnInit {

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
        const value: DeathWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startDeathWithdrawalTaskAction(value));

    }
}
