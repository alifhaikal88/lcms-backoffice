import {createSelector} from '@ngrx/store';
import {selectPaymentModuleState} from '@app/payment/payment.state';

export const selectReferralState = createSelector(selectPaymentModuleState, state => state.referralState);
export const selectReferralResult = createSelector(selectReferralState, state => state.referralResult);
export const selectReferralCount = createSelector(selectReferralResult, state => state.totalSize);
export const selectReferral = createSelector(selectReferralState, state => state.referral);
export const selectReferralAssignedTaskResult = createSelector(selectReferralState, state => state.referralTaskResult);
export const selectReferralAssignedCountTask = createSelector(selectReferralState, state => state.referralAssignedTaskCount);
export const selectReferralPooledTaskResult = createSelector(selectReferralState, state => state.referralTaskResult);
export const selectReferralPooledCountTask = createSelector(selectReferralState, state => state.referralPooledTaskCount);
export const selectReferralTask = createSelector(selectReferralState, state => state.referralTask);
export const selectReferralRecordResult = createSelector(selectReferralState, state => state.referralRecordResult);
export const selectReferralRecipients = createSelector(selectReferralState, state => state.referralRecipients);
export const selectReferralTransactions = createSelector(selectReferralState, state => state.referralRecipientTransactions);
