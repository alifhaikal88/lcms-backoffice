import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {EosWithdrawalTaskStarter} from "@app/shared/models/eos-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startEosWithdrawalTaskAction
} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action";

@Component({
    selector: 'lcms-eos-withdrawal-task-starter-page',
    templateUrl: './eos-withdrawal-task-starter.page.html'
})
export class EosWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryId: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            terminationDate: [null, Validators.required],
            eosCode: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: EosWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startEosWithdrawalTaskAction(value));

    }
}
