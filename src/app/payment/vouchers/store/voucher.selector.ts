import {selectPaymentModuleState} from "@app/payment/payment.state";
import {createSelector} from "@ngrx/store";

export const selectVoucherState = createSelector(selectPaymentModuleState, state => state.voucherState);
export const selectVoucherResult = createSelector(selectVoucherState, state => state.voucherResult);
export const selectVoucher = createSelector(selectVoucherState, state => state.voucher);
