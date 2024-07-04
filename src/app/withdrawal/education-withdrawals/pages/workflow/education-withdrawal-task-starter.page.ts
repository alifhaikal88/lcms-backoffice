import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {EducationWithdrawalTaskStarter} from "@app/shared/models/education-withdrawal-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startEducationWithdrawalTaskAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {DATE_FORMAT} from "@app/app.constants";

@Component({
    selector: 'lcms-education-withdrawal-task-starter-page',
    templateUrl: './education-withdrawal-task-starter.page.html'
})
export class EducationWithdrawalTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            militaryNo: [null, Validators.required],
            withdrawalSource: [null, Validators.required],
            universityCode: [null, Validators.required],
            receiptNo: [null, Validators.required],
            receiptDate: [null, Validators.required]
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: EducationWithdrawalTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startEducationWithdrawalTaskAction(value));

    }

    protected readonly DATE_FORMAT = DATE_FORMAT;
}
