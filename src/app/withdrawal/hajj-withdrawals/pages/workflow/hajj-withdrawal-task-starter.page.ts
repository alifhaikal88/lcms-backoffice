import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {startHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";
import {DATE_FORMAT} from "@app/app.constants";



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
            withdrawalSource: [WithdrawalSource.MYWIRA, Validators.required],
            verifiedDate: [new Date(), Validators.required],
            arrivalDate: [new Date(), Validators.required],
            departureDate: [new Date(), Validators.required],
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

    protected readonly DATE_FORMAT = DATE_FORMAT;
}
