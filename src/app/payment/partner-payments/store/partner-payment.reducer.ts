import {Action, createReducer, on} from '@ngrx/store';
import {initPartnerPaymentTaskSummary,} from '@app/shared/models/partner-payment.model';
import {
    countAssignedPartnerPaymentSuccessAction,
    countPooledPartnerPaymentSuccessAction,
    findAssignedPartnerPaymentsSuccessAction,
    findPagedPartnerPaymentsSuccessAction,
    findPartnerPaymentByReferenceNoSuccessAction,
    findPartnerPaymentTaskByTaskIdSuccessAction,
    findPartnerPaymentTransactionsSuccessAction, findPartnerPaymentWithdrawalsSuccessAction,
    findPooledPartnerPaymentsSuccessAction,
    findRecordPartnerPaymentsSuccessAction,
    findUndisbursedAtm101WithdrawalsSuccessAction,
    findUndisbursedKwdsWithdrawalsSuccessAction,
    loadPartnerPaymentAction,
    newPartnerPaymentTaskAction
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
    on(countAssignedPartnerPaymentSuccessAction, (state, {count}) => {
        return {...state, partnerPaymentAssignedTaskCount: count};
    }),
    on(countPooledPartnerPaymentSuccessAction, (state, {count}) => {
        return {...state, partnerPaymentPooledTaskCount: count};
    }),
    on(findPartnerPaymentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, partnerPaymentTask: result};
    }),
    on(loadPartnerPaymentAction, (state, result) => {
        return {...state, partnerPayment: result};
    }),
    on(newPartnerPaymentTaskAction, (state, result) => {
        return {...state, partnerPaymentTask: initPartnerPaymentTaskSummary};
    }),
    on(findRecordPartnerPaymentsSuccessAction, (state, result) => {
        return {...state, partnerPaymentRecordResult: result};
    }),
    on(findPartnerPaymentByReferenceNoSuccessAction, (state, result) => {
        return {...state, partnerPayment: result};
    }),
    on(findPartnerPaymentWithdrawalsSuccessAction, (state, {withdrawals}) => {
        return {...state, partnerPaymentWithdrawals: withdrawals};
    }),
    on(findPartnerPaymentTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, partnerPaymentTransactions: transactions};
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
