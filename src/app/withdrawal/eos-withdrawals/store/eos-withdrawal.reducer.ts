import {Action, createReducer, on} from '@ngrx/store';
import {
    countEosWithdrawalTaskSuccessAction, findArchivedEosWithdrawalsSuccessAction,
    findAssignedEosWithdrawalsSuccessAction,
    findEosWithdrawalByReferenceNoSuccessAction,
    findEosWithdrawalTaskByTaskIdSuccessAction,
    findPagedEosWithdrawalsSuccessAction,
    findPooledEosWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadEosWithdrawalAction,
} from '@app/withdrawal/eos-withdrawals/store/eos-withdrawal.action';
import {EosWithdrawalState, initState} from '@app/withdrawal/eos-withdrawals/store/eos-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedEosWithdrawalsSuccessAction, (state, result) => {
        return {...state, eosWithdrawalResult: result};
    }),
    on(findAssignedEosWithdrawalsSuccessAction, (state, result) => {
        return {...state, eosWithdrawalTaskResult: result};
    }),
    on(findPooledEosWithdrawalsSuccessAction, (state, result) => {
        return {...state, eosWithdrawalTaskResult: result};
    }),
    on(findArchivedEosWithdrawalsSuccessAction, (state, result) => {
        return {...state, eosWithdrawalRecordResult: result};
    }),
    on(countEosWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, eosWithdrawalTaskCount: count};
    }),
    on(findEosWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, eosWithdrawalTask: result};
    }),
    on(loadEosWithdrawalAction, (state, result) => {
        return {...state, eosWithdrawal: result};
    }),
    on(findEosWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, eosWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, eosWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, eosWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, eosWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, eosWithdrawalBudget: result};
    }),
);

export function eosWithdrawalReducer(state: EosWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
