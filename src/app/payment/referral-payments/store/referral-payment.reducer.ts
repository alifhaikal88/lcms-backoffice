import {Action, createReducer, on} from '@ngrx/store';
import {initReferralPaymentTaskSummary,} from '@app/shared/models/referral-payment.model';
import {
    countReferralPaymentTaskSuccessAction,
    findArchivedReferralPaymentsSuccessAction,
    findAssignedReferralPaymentsSuccessAction,
    findPagedReferralPaymentsSuccessAction,
    findPooledReferralPaymentsSuccessAction,
    findReferralPaymentByReferenceNoSuccessAction,
    findReferralPaymentRecipientsSuccessAction,
    findReferralPaymentRecipientTransactionsSuccessAction,
    findReferralPaymentTaskByTaskIdSuccessAction,
    loadReferralPaymentAction,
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
    on(findArchivedReferralPaymentsSuccessAction, (state, result) => {
        return {...state, referralPaymentRecordResult: result};
    }),
    on(countReferralPaymentTaskSuccessAction, (state, count) => {
        return {...state, referralPaymentTaskCount: count};
    }),
    on(findReferralPaymentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, referralPaymentTask: result};
    }),
    on(loadReferralPaymentAction, (state, result) => {
        return {...state, referralPayment: result};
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
