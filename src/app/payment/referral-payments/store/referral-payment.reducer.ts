import {Action, createReducer, on} from '@ngrx/store';
import {initReferralPaymentTaskSummary,} from '@app/shared/models/referral-payment.model';
import {
    countAssignedReferralPaymentSuccessAction,
    countPooledReferralPaymentSuccessAction,
    findAssignedReferralPaymentsSuccessAction,
    findPagedReferralPaymentsSuccessAction,
    findPooledReferralPaymentsSuccessAction,
    findRecordReferralPaymentsSuccessAction,
    findReferralPaymentByReferenceNoSuccessAction,
    findReferralPaymentRecipientsSuccessAction,
    findReferralPaymentRecipientTransactionsSuccessAction,
    findReferralPaymentTaskByTaskIdSuccessAction,
    loadReferralPaymentAction,
    newReferralPaymentTaskAction
} from '@app/payment/referral-payments/store/referral-payment.action';
import {initState, ReferralPaymentState} from '@app/payment/referral-payments/store/referral-payment.state';


const reducer = createReducer(
    initState,
    on(findPagedReferralPaymentsSuccessAction, (state, result) => {
        return {...state, referralPaymentResult: result};
    }),
    on(findAssignedReferralPaymentsSuccessAction, (state, result) => {
        return {...state, referralPaymentTaskResult: result};
    }),
    on(findPooledReferralPaymentsSuccessAction, (state, result) => {
        return {...state, referralPaymentTaskResult: result};
    }),
    on(countAssignedReferralPaymentSuccessAction, (state, {count}) => {
        return {...state, referralPaymentAssignedTaskCount: count};
    }),
    on(countPooledReferralPaymentSuccessAction, (state, {count}) => {
        return {...state, referralPaymentPooledTaskCount: count};
    }),
    on(findReferralPaymentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, referralPaymentTask: result};
    }),
    on(loadReferralPaymentAction, (state, result) => {
        return {...state, referralPayment: result};
    }),
    on(newReferralPaymentTaskAction, (state, result) => {
        return {...state, referralPaymentTask: initReferralPaymentTaskSummary};
    }),
    on(findRecordReferralPaymentsSuccessAction, (state, result) => {
        return {...state, referralPaymentRecordResult: result};
    }),
    on(findReferralPaymentByReferenceNoSuccessAction, (state, result) => {
        return {...state, referralPayment: result};
    }),
    on(findReferralPaymentRecipientsSuccessAction, (state, {recipients}) => {
        return {...state, referralPaymentRecipients: recipients};
    }),
    on(findReferralPaymentRecipientTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, referralPaymentRecipientTransactions: transactions};
    }),
);

export function referralPaymentReducer(state: ReferralPaymentState | undefined, action: Action) {
    return reducer(state, action);
}
