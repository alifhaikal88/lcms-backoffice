import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Observable} from "rxjs";
import {WithdrawalTracker} from "@app/shared/models/withdrawal-tracker.model";
import {selectWithdrawalTracker} from "@app/frontdesk/withdrawals/store/withdrawal.selector";
import {lookupWithdrawalTrackerByWithdrawalNoAction} from "@app/frontdesk/withdrawals/store/withdrawal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-withdrawal-tracker-page',
    templateUrl: './withdrawal.tracker.page.html',
})
export class WithdrawalTrackerPage implements OnInit, OnDestroy {
    searchForm: FormGroup;
    withdrawalTracker$: Observable<WithdrawalTracker>; // Adjust the type based on your state
    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.searchForm = this.fb.group({
            withdrawalNo: [null, Validators.required],
        });
        this.withdrawalTracker$ = this.store.select(selectWithdrawalTracker);
    }

    ngOnInit(): void {
    }


    search() {
        if (this.searchForm.valid) {
            this.store.dispatch(lookupWithdrawalTrackerByWithdrawalNoAction({withdrawalNo: this.searchForm.controls['withdrawalNo'].value}));
        }
    }

    back() {
        this.router.navigate(['frontdesk']);
    }

    ngOnDestroy(): void {
    }
}
