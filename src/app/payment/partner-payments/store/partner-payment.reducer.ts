import {Action, createReducer, on} from '@ngrx/store';
import {initPartnerPaymentTaskSummary,} from '@app/shared/models/partner-payment.model';
import {
    countPartnerPaymentTaskAction, countPartnerPaymentTaskSuccessAction, findArchivedPartnerPaymentsSuccessAction,
    findAssignedPartnerPaymentsSuccessAction,
    findPagedPartnerPaymentsSuccessAction,
    findPartnerPaymentByReferenceNoSuccessAction,
    findPartnerPaymentTaskByTaskIdSuccessAction,
    findPartnerPaymentWithdrawalsSuccessAction, findPaymentDocumentsSuccessAction, findPaymentTransactionsSuccessAction,
    findPooledPartnerPaymentsSuccessAction,
    findUndisbursedAtm101WithdrawalsSuccessAction,
    findUndisbursedKwdsWithdrawalsSuccessAction,
    loadPartnerPaymentAction,
} from '@app/payment/partner-payments/store/partner-payment.action';
import {initState, PartnerPaymentState} from '@app/payment/partner-payments/store/partner-payment.state';


const reducer = createReducer(
    initState,
    on(findPagedPartnerPaymentsSuccessAction, (state, result) => {
        return {...state, partnerPaymentResult: result};
    }),
    on(findAssignedPartnerPaymentsSuccessAction, (state, result) => {
        return {...state, partnerPaymentTaskResult: result};
    }),
    on(findPooledPartnerPaymentsSuccessAction, (state, result) => {
        return {...state, partnerPaymentTaskResult: result};
    }),
    on(findArchivedPartnerPaymentsSuccessAction, (state, result) => {
        return {...state, partnerPaymentRecordResult: result};
    }),
    on(countPartnerPaymentTaskSuccessAction, (state, count) => {
        return {...state, partnerPaymentTaskCount: count};
    }),
    on(findPartnerPaymentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, partnerPaymentTask: result};
    }),
    on(loadPartnerPaymentAction, (state, result) => {
        return {...state, partnerPayment: result};
    }),
    on(findPartnerPaymentByReferenceNoSuccessAction, (state, result) => {
        return {...state, partnerPayment: result};
    }),
    on(findPartnerPaymentWithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, partnerPaymentWithdrawals: withdrawals};
    }),
    on(findPaymentTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, partnerPaymentTransactions: transactions};
    }),
    on(findPaymentDocumentsSuccessAction, (state, {documents}) => {
        return {...state, partnerPaymentDocuments: documents};
    }),
    on(findUndisbursedKwdsWithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, undisbursedWithdrawals: withdrawals};
    }),
    on(findUndisbursedAtm101WithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, undisbursedWithdrawals: withdrawals};
    }),
);

export function partnerPaymentReducer(state: PartnerPaymentState | undefined, action: Action) {
    return reducer(state, action);
}
