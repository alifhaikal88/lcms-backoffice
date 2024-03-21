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

export const FEATURE_NAME = 'payment';
export const selectPaymentModuleState = createFeatureSelector<PaymentModuleState>(
    FEATURE_NAME
);

export interface PaymentModuleState {
    partnerState: PartnerState;
    referralPaymentState: ReferralPaymentState;
    disbursementState: DisbursementState;
    voucherState: VoucherState;
}

export const reducers: ActionReducerMap<PaymentModuleState> = {
    partnerState: partnerReducer,
    referralPaymentState: referralPaymentReducer,
    disbursementState: disbursementReducer,
    voucherState: voucherReducer,
};


export interface State extends AppState {
    payment: PaymentModuleState;
}
