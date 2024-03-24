import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startWithdrawalCancellationTaskAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {WithdrawalCancellationTaskStarter} from "@app/shared/models/withdrawal-cancellation-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-withdrawal-cancellation-task-starter-page',
    templateUrl: './withdrawal-cancellation-task-starter.page.html'
})

export class WithdrawalCancellationTaskStarterPage implements OnInit {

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
        const value: WithdrawalCancellationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startWithdrawalCancellationTaskAction(value));
    }
}
