import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {VoucherState} from "@app/payment/vouchers/store/voucher.state";
import {voucherReducer} from "@app/payment/vouchers/store/voucher.reducer";
import {disbursementReducer} from "@app/payment/disbursements/store/disbursement.reducer";
import {DisbursementState} from "@app/payment/disbursements/store/disbursement.state";

export const FEATURE_NAME = 'payment';
export const selectPaymentModuleState = createFeatureSelector<PaymentModuleState>(
    FEATURE_NAME
);

export interface PaymentModuleState {
    disbursementState: DisbursementState
    voucherState: VoucherState
}

export const reducers: ActionReducerMap<PaymentModuleState> = {
    disbursementState: disbursementReducer,
    voucherState: voucherReducer,
};


export interface State extends AppState {
    payment: PaymentModuleState;
}
