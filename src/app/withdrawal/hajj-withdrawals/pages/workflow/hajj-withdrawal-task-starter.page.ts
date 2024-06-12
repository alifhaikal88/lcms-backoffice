import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {startHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@Component({
    selector: 'lcms-hajj-withdrawal-task-starter-page',
    templateUrl: './hajj-withdrawal-task-starter.page.html'
})
export class HajjWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryNo: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            verifiedDate: [null, Validators.required],
            arrivalDate: [null, Validators.required],
            departureDate: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: HajjWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startHajjWithdrawalTaskAction(value));

    }
}
