import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startProgramWithdrawalTaskAction
} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.action";

@Component({
    selector: 'lcms-program-withdrawal-task-starter-page',
    templateUrl: './program-withdrawal-task-starter.page.html'
})

export class ProgramWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryId: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            program: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ProgramWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startProgramWithdrawalTaskAction(value));

    }
}
