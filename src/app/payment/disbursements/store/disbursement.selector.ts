import {selectPaymentModuleState} from "@app/payment/payment.state";
import {createSelector} from "@ngrx/store";

export const selectDisbursementState = createSelector(selectPaymentModuleState, state => state.disbursementState);
export const selectDisbursementResult = createSelector(selectDisbursementState, state => state.disbursementResult);
export const selectDisbursement = createSelector(selectDisbursementState, state => state.disbursement);
export const selectDisbursementItems = createSelector(selectDisbursementState, state => state.disbursementItems);
export const selectUndisbursedVouchers = createSelector(selectDisbursementState, state => state.undisbursedVouchers);
export const selectSequenceGenerators = createSelector(selectDisbursementState, state => state.sequenceGenerators);
