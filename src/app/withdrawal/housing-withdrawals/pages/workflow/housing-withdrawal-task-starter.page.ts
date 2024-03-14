import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {HousingWithdrawalTaskStarter} from "@app/shared/models/housing-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startHousingWithdrawalTaskAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";

@Component({
    selector: 'lcms-housing-withdrawal-task-starter-page',
    templateUrl: './housing-withdrawal-task-starter.page.html'
})
export class HousingWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryId: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            withdrawalReason: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: HousingWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startHousingWithdrawalTaskAction(value));

    }
}
