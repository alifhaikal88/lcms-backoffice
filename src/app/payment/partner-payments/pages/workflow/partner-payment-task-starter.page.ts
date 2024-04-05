import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {select, Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    findUndisbursedAtm101WithdrawalsAction, findUndisbursedKwdsWithdrawalsAction,
    findUndisbursedKwdsWithdrawalsSuccessAction,
    startPartnerPaymentTaskAction
} from '@app/payment/partner-payments/store/partner-payment.action';
import {PartnerPaymentTaskStarter} from "@app/shared/models/partner-payment-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {PartnerPaymentType} from "@app/shared/models/partner-payment-type.enum";
import {Observable} from "rxjs";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {
    selectUndisbursedWithdrawals
} from "@app/payment/partner-payments/store/partner-payment.selector";
import {Voucher} from "@app/shared/models/voucher.model";
import {take} from "rxjs/operators";

@Component({
    selector: 'lcms-partner-payment-task-starter-page',
    templateUrl: './partner-payment-task-starter.page.html'
})

export class PartnerPaymentTaskStarterPage implements OnInit {
    editorForm: FormGroup;
    undisbursedWithdrawals$: Observable<Withdrawal[]>;
    withdrawals: Withdrawal[] = [];
    totalAmount: number = 0;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.undisbursedWithdrawals$ = this.store.pipe(select(selectUndisbursedWithdrawals))
        this.editorForm = this.fb.group({
            cappedAmount: [100000.00, Validators.required],
            paymentType: [null, Validators.required],
            partner: [null, Validators.required],
        });
        this.onPaymentTypeChange();

    }

    ngOnInit(): void {
    }

    onPaymentTypeChange() {
        this.editorForm.get('paymentType').valueChanges.subscribe(selectedValue => {
            console.log(selectedValue);
            switch (selectedValue) {
                case PartnerPaymentType.KWDS:
                    this.store.dispatch(findUndisbursedKwdsWithdrawalsAction({cappedAmount: 100000.00}));
                    break;
                case PartnerPaymentType.ATM101:
                    this.store.dispatch(findUndisbursedAtm101WithdrawalsAction({cappedAmount: 100000.00}));
                    break;
                default:
                    this.store.dispatch(findUndisbursedAtm101WithdrawalsAction({cappedAmount: 100000.00}));
                    break;

            }
        });
    }


    onRowSelect(withdrawal: Withdrawal) {
        // setTimeout(() => {
        if (!this.withdrawals.includes(withdrawal)) {
            this.undisbursedWithdrawals$.pipe(take(1)).subscribe(v => {
                const filteredVouchers = v.filter(v => v.referenceNo === withdrawal.referenceNo);
                this.withdrawals = this.withdrawals.concat(filteredVouchers);
                this.calculateTotalPayable();
            });
        }
        // }, 0);
    }

    onRowUnselect(withdrawal: Withdrawal) {
        // setTimeout(() => {
        if (this.withdrawals.includes(withdrawal)) {
            this.withdrawals = this.withdrawals.filter(vr => vr.referenceNo !== withdrawal.referenceNo);
            this.calculateTotalPayable();
        }
        // }, 0);
    }

    private clearSelection() {
        this.withdrawals = [];
    }

    calculateTotalPayable() {
        // todoL only kwds or atm101
        this.totalAmount = this.withdrawals.reduce((total, curr) => total += curr.approvedAmount, 0);
    }

    doDraft() {
        const value: PartnerPaymentTaskStarter = {
            ...this.editorForm.value,
            withdrawals: this.withdrawals
        };
        this.store.dispatch(startPartnerPaymentTaskAction(value));
    }
}
