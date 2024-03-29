import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {FiftyWithdrawalTaskStarter} from "@app/shared/models/fifty-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startFiftyWithdrawalTaskAction
} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action";

@Component({
    selector: 'lcms-fifty-withdrawal-task-starter-page',
    templateUrl: './fifty-withdrawal-task-starter.page.html'
})
export class FiftyWithdrawalTaskStarterPage implements OnInit {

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
        const value: FiftyWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startFiftyWithdrawalTaskAction(value));

    }
}
