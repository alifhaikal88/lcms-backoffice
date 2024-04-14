import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Observable} from "rxjs";
import {WithdrawalTracker} from "@app/shared/models/withdrawal-tracker.model";
import {selectWithdrawalTracker, selectWithdrawalTrackers} from "@app/frontdesk/withdrawals/store/withdrawal.selector";
import {
    lookupWithdrawalTrackerByWithdrawalNoAction,
    lookupWithdrawalTrackersByMilitaryIdAction
} from "@app/frontdesk/withdrawals/store/withdrawal.action";
import {filter} from "rxjs/operators";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-tracker-page',
    templateUrl: './contribution-revision-tracker.page.html',
})
export class ContributionRevisionTrackerPage implements OnInit, OnDestroy {
    withdrawalForm: FormGroup;
    withdrawalsForm: FormGroup;
    withdrawalTracker$: Observable<WithdrawalTracker>;
    withdrawalTracker: WithdrawalTracker;
    withdrawalTrackers$: Observable<WithdrawalTracker[]>;
    withdrawalEvents = [];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.withdrawalTracker$ = this.store.select(selectWithdrawalTracker);
        this.withdrawalTrackers$ = this.store.select(selectWithdrawalTrackers);
        this.withdrawalForm = this.fb.group({
            withdrawalNo: [null, Validators.required],
        });
        this.withdrawalsForm = this.fb.group({
            militaryId: [null, Validators.required],
        });

        this.withdrawalTracker$.pipe(
            untilDestroyed(this),
            filter(tracker => tracker.uuid != null))
            .subscribe(tracker => {
                this.withdrawalTracker = tracker;
                this.withdrawalEvents = [
                    {state: 'Requested', date: this.withdrawalTracker.requestedDate},
                    {state: 'Processing', date: this.withdrawalTracker.processingDate},
                    {state: 'Approved', date: this.withdrawalTracker.approvedDate},
                    {state: 'Submitted', date: this.withdrawalTracker.submittedDate},
                    {state: 'Paid', date: this.withdrawalTracker.paidDate},
                ]
            });

    }

    ngOnInit(): void {
    }

    searchWithdrawal() {
        if (this.withdrawalForm.valid) {
            this.store.dispatch(lookupWithdrawalTrackerByWithdrawalNoAction({withdrawalNo: this.withdrawalForm.controls['withdrawalNo'].value}));
        }
    }

    searchWithdrawals() {
        if (this.withdrawalsForm.valid) {
            this.store.dispatch(lookupWithdrawalTrackersByMilitaryIdAction({militaryId: this.withdrawalsForm.controls['militaryId'].value}));
        }
    }

    back() {
        this.router.navigate(['frontdesk']);
    }

    ngOnDestroy(): void {
    }
}
