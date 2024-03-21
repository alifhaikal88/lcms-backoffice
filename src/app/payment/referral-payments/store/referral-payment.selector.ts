import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectReferralPaymentState = createSelector(selectPaymentModuleState, state => state.referralPaymentState);
export const selectReferralPaymentResult = createSelector(selectReferralPaymentState, state => state.referralPaymentResult);
export const selectReferralPaymentCount = createSelector(selectReferralPaymentResult, state => state.totalSize);
export const selectReferralPayment = createSelector(selectReferralPaymentState, state => state.referralPayment);
export const selectReferralPaymentAssignedTaskResult = createSelector(selectReferralPaymentState, state => state.referralPaymentTaskResult);
export const selectReferralPaymentAssignedCountTask = createSelector(selectReferralPaymentState, state => state.referralPaymentAssignedTaskCount);
export const selectReferralPaymentPooledTaskResult = createSelector(selectReferralPaymentState, state => state.referralPaymentTaskResult);
export const selectReferralPaymentPooledCountTask = createSelector(selectReferralPaymentState, state => state.referralPaymentPooledTaskCount);
export const selectReferralPaymentTask = createSelector(selectReferralPaymentState, state => state.referralPaymentTask);
export const selectReferralPaymentRecordResult = createSelector(selectReferralPaymentState, state => state.referralPaymentRecordResult);
export const selectReferralPaymentRecipients = createSelector(selectReferralPaymentState, state => state.referralPaymentRecipients);
export const selectReferralPaymentTransactions = createSelector(selectReferralPaymentState, state => state.referralPaymentRecipientTransactions);
