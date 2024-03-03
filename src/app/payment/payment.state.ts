import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {VoucherState} from "@app/payment/vouchers/store/voucher.state";
import {voucherReducer} from "@app/payment/vouchers/store/voucher.reducer";

export const FEATURE_NAME = 'payment';
export const selectPaymentModuleState = createFeatureSelector<PaymentModuleState>(
    FEATURE_NAME
);

export interface PaymentModuleState {
    voucherState: VoucherState
}

export const reducers: ActionReducerMap<PaymentModuleState> = {
    voucherState: voucherReducer,
};


export interface State extends AppState {
    payment: PaymentModuleState;
}
