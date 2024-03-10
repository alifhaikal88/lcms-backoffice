import {Action, createReducer, on} from '@ngrx/store';
import {initReferralTaskSummary,} from '@app/shared/models/referral.model';
import {
    countAssignedReferralSuccessAction,
    countPooledReferralSuccessAction,
    findAssignedReferralsSuccessAction,
    findPagedReferralsSuccessAction,
    findPooledReferralsSuccessAction,
    findRecordReferralsSuccessAction,
    findReferralByReferenceNoSuccessAction,
    findReferralRecipientsSuccessAction,
    findReferralRecipientTransactionsSuccessAction,
    findReferralTaskByTaskIdSuccessAction,
    loadReferralAction,
    newReferralTaskAction
} from '@app/payment/referrals/store/referral.action';
import {initState, ReferralState} from '@app/payment/referrals/store/referral.state';


const reducer = createReducer(
    initState,
    on(findPagedReferralsSuccessAction, (state, result) => {
        return {...state, referralResult: result};
    }),
    on(findAssignedReferralsSuccessAction, (state, result) => {
        return {...state, referralTaskResult: result};
    }),
    on(findPooledReferralsSuccessAction, (state, result) => {
        return {...state, referralTaskResult: result};
    }),
    on(countAssignedReferralSuccessAction, (state, {count}) => {
        return {...state, referralAssignedTaskCount: count};
    }),
    on(countPooledReferralSuccessAction, (state, {count}) => {
        return {...state, referralPooledTaskCount: count};
    }),
    on(findReferralTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, referralTask: result};
    }),
    on(loadReferralAction, (state, result) => {
        return {...state, referral: result};
    }),
    on(newReferralTaskAction, (state, result) => {
        return {...state, referralTask: initReferralTaskSummary};
    }),
    on(findRecordReferralsSuccessAction, (state, result) => {
        return {...state, referralRecordResult: result};
    }),
    on(findReferralByReferenceNoSuccessAction, (state, result) => {
        return {...state, referral: result};
    }),
    on(findReferralRecipientsSuccessAction, (state, {recipients}) => {
        return {...state, referralRecipients: recipients};
    }),
    on(findReferralRecipientTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, referralRecipientTransactions: transactions};
    }),
);

export function referralReducer(state: ReferralState | undefined, action: Action) {
    return reducer(state, action);
}
