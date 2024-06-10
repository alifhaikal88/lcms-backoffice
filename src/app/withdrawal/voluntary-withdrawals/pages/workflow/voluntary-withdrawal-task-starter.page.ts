import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {VoluntaryWithdrawalTaskStarter} from "@app/shared/models/voluntary-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startVoluntaryWithdrawalTaskAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";

@Component({
    selector: 'lcms-voluntary-withdrawal-task-starter-page',
    templateUrl: './voluntary-withdrawal-task-starter.page.html'
})
export class VoluntaryWithdrawalTaskStarterPage implements OnInit {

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
        const value: VoluntaryWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startVoluntaryWithdrawalTaskAction(value));

    }
}
