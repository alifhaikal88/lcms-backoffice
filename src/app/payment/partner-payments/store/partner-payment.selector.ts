import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectPartnerPaymentState = createSelector(selectPaymentModuleState, state => state.partnerPaymentState);
export const selectPartnerPaymentResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentResult);
export const selectPartnerPayment = createSelector(selectPartnerPaymentState, state => state.partnerPayment);
export const selectPartnerPaymentTaskCount = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTaskCount);
export const selectPartnerPaymentAssignedTaskResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTaskResult);
export const selectPartnerPaymentPooledTaskResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTaskResult);
export const selectPartnerPaymentTask = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTask);
export const selectPartnerPaymentRecordResult = createSelector(selectPartnerPaymentState, state => state.partnerPaymentRecordResult);
export const selectPartnerPaymentWithdrawals = createSelector(selectPartnerPaymentState, state => state.partnerPaymentWithdrawals);
export const selectPartnerPaymentTransactions = createSelector(selectPartnerPaymentState, state => state.partnerPaymentTransactions);
export const selectPartnerPaymentDocuments = createSelector(selectPartnerPaymentState, state => state.partnerPaymentDocuments);
export const selectUndisbursedWithdrawals = createSelector(selectPartnerPaymentState, state => state.undisbursedWithdrawals);
