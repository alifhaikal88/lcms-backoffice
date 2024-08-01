import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {VoucherState} from "@app/payment/vouchers/store/voucher.state";
import {voucherReducer} from "@app/payment/vouchers/store/voucher.reducer";
import {disbursementReducer} from "@app/payment/disbursements/store/disbursement.reducer";
import {DisbursementState} from "@app/payment/disbursements/store/disbursement.state";
import {ReferralPaymentState} from "@app/payment/referral-payments/store/referral-payment.state";
import {PartnerState} from "@app/payment/partners/store/partner.state";
import {partnerReducer} from "@app/payment/partners/store/partner.reducer";
import {referralPaymentReducer} from "@app/payment/referral-payments/store/referral-payment.reducer";
import {partnerPaymentReducer} from "@app/payment/partner-payments/store/partner-payment.reducer";
import {PartnerPaymentState} from "@app/payment/partner-payments/store/partner-payment.state";
import {PaymentBudgetState} from "@app/payment/payment-budgets/store/payment-budget.state";
import {paymentBudgetReducer} from "@app/payment/payment-budgets/store/payment-budget.reducer";
import {PartnerGarnishmentState} from "@app/payment/partner-garnishments/store/partner-garnishment.state";
import {partnerGarnishmentReducer} from "@app/payment/partner-garnishments/store/partner-garnishment.reducer";

export const FEATURE_NAME = 'payment';
export const selectPaymentModuleState = createFeatureSelector<PaymentModuleState>(
    FEATURE_NAME
);

export interface PaymentModuleState {
    partnerState: PartnerState;
    partnerGarnishmentState: PartnerGarnishmentState;
    partnerPaymentState: PartnerPaymentState;
    referralPaymentState: ReferralPaymentState;
    disbursementState: DisbursementState;
    paymentBudgetState: PaymentBudgetState
    voucherState: VoucherState;
}

export const reducers: ActionReducerMap<PaymentModuleState> = {
    partnerState: partnerReducer,
    partnerGarnishmentState: partnerGarnishmentReducer,
    partnerPaymentState: partnerPaymentReducer,
    referralPaymentState: referralPaymentReducer,
    disbursementState: disbursementReducer,
    paymentBudgetState: paymentBudgetReducer,
    voucherState: voucherReducer,
};


export interface State extends AppState {
    payment: PaymentModuleState;
}
