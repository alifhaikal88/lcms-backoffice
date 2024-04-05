import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectPartnerPaymentState = createSelector(selectPaymentModuleState, state => state.partnerPaymentState);
export const selectPartnerPaymentResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentResult);
export const selectPartnerPaymentCount = createSelector(selectPartnerPaymentResult, state => state.totalSize);
export const selectPartnerPayment = createSelector(selectPartnerPaymentState, state => state.partnerPayment);
export const selectPartnerPaymentAssignedTaskResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTaskResult);
export const selectPartnerPaymentAssignedCountTask = createSelector(selectPartnerPaymentState, state => state.partnerPaymentAssignedTaskCount);
export const selectPartnerPaymentPooledTaskResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTaskResult);
export const selectPartnerPaymentPooledCountTask = createSelector(selectPartnerPaymentState, state => state.partnerPaymentPooledTaskCount);
export const selectPartnerPaymentTask = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTask);
export const selectPartnerPaymentRecordResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentRecordResult);
export const selectPartnerPaymentTransactions = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTransactions);
export const selectUndisbursedKwdsWithdrawals = createSelector(selectPartnerPaymentState, state => state.undisbursedKwdsWithdrawals);
export const selectUndisbursedAtm101Withdrawals = createSelector(selectPartnerPaymentState, state => state.undisbursedKwdsWithdrawals);
