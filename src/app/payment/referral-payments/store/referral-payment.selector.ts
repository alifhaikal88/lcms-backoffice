import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectReferralPaymentState = createSelector(selectPaymentModuleState, state => state.referralPaymentState);
export const selectReferralPaymentResult = createSelector(selectReferralPaymentState, state => state.referralPaymentResult);
export const selectReferralPayment = createSelector(selectReferralPaymentState, state => state.referralPayment);
export const selectReferralPaymentTaskCount = createSelector(selectReferralPaymentState, state => state.referralPaymentTaskCount);
export const selectReferralPaymentAssignedTaskResult = createSelector(selectReferralPaymentState, state => state.referralPaymentTaskResult);
export const selectReferralPaymentPooledTaskResult = createSelector(selectReferralPaymentState, state => state.referralPaymentTaskResult);
export const selectReferralPaymentTask = createSelector(selectReferralPaymentState, state => state.referralPaymentTask);
export const selectReferralPaymentRecordResult = createSelector(selectReferralPaymentState, state => state.referralPaymentRecordResult);
export const selectReferralPaymentRecipients = createSelector(selectReferralPaymentState, state => state.referralPaymentRecipients);
export const selectReferralPaymentTransactions = createSelector(selectReferralPaymentState, state => state.referralPaymentTransactions);
export const selectReferralPaymentDocuments = createSelector(selectReferralPaymentState, state => state.referralPaymentDocuments);
