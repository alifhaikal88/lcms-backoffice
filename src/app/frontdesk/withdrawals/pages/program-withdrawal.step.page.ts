import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";
import {
    checkProgramWithdrawalEligibilityAction,
    startProgramWithdrawalTaskAction
} from "@app/frontdesk/withdrawals/store/withdrawal.action";
import {Observable} from "rxjs";
import {WithdrawalEligibilityResult} from "@app/shared/models/withdrawal-eligibility-result.model";
import {selectProgramWithdrawalEligibilityResult} from "@app/frontdesk/withdrawals/store/withdrawal.selector";
import {HajjWithdrawalTaskStarter} from "@app/shared/models/hajj-withdrawal-task-starter.model";
import {startHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";
import {ProgramWithdrawalTaskStarter} from "@app/shared/models/program-withdrawal-task-starter.model";

@UntilDestroy()
@Component({
    selector: 'lcms-program-withdrawal-step-page',
    templateUrl: './program-withdrawal.step.page.html',
})
export class ProgramWithdrawalStepPage implements OnInit, OnDestroy {
    eligibilityForm: FormGroup;
    eligibilityResult$: Observable<WithdrawalEligibilityResult>; // Adjust the type based on your state
    routeItems: MenuItem[];
    activeIndex: number = 0; // Keep track of the active step
    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.eligibilityForm = this.fb.group({
            militaryId: [null, Validators.required],
            withdrawalSource: [WithdrawalSource.WALK_IN, Validators.required],
            program: [null, Validators.required],
        });
        this.eligibilityResult$ = this.store.select(selectProgramWithdrawalEligibilityResult);
    }

    ngOnInit(): void {
        this.routeItems = [
            {
                label: 'Withdrawal', command: (event: any) => {
                    this.activeIndex = 0;
                }
            },
            {
                label: 'Result', command: (event: any) => {
                    this.activeIndex = 1;
                }
            }
        ];
    }

    // Function to move to the next step
    nextStep() {
        this.activeIndex++;
    }

    // Function to move to the previous step
    prevStep() {
        this.activeIndex--;
    }

    submitForm() {
        if (this.eligibilityForm.valid) {
            this.store.dispatch(checkProgramWithdrawalEligibilityAction(this.eligibilityForm.value));
            this.activeIndex++;
        }
    }


    draftProgramWithdrawal() {
        this.store.dispatch(checkProgramWithdrawalEligibilityAction(this.eligibilityForm.value));
        const value: ProgramWithdrawalTaskStarter = {
            ...this.eligibilityForm.value
        };
        this.store.dispatch(startProgramWithdrawalTaskAction(value));
    }

    back() {
        this.router.navigate(['frontdesk']);
    }

    ngOnDestroy(): void {
    }
}
