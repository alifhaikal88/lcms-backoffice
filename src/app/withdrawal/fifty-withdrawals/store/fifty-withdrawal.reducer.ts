import {Action, createReducer, on} from '@ngrx/store';
import {
    countFiftyWithdrawalTaskSuccessAction, findArchivedFiftyWithdrawalsSuccessAction,
    findAssignedFiftyWithdrawalsSuccessAction,
    findFiftyWithdrawalByReferenceNoSuccessAction,
    findFiftyWithdrawalTaskByTaskIdSuccessAction,
    findPagedFiftyWithdrawalsSuccessAction,
    findPooledFiftyWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadFiftyWithdrawalAction,
} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action';
import {FiftyWithdrawalState, initState} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedFiftyWithdrawalsSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalResult: result};
    }),
    on(findAssignedFiftyWithdrawalsSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalTaskResult: result};
    }),
    on(findPooledFiftyWithdrawalsSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalTaskResult: result};
    }),
    on(findArchivedFiftyWithdrawalsSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalRecordResult: result};
    }),
    on(countFiftyWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, fiftyWithdrawalTaskCount: count};
    }),
    on(findFiftyWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalTask: result};
    }),
    on(loadFiftyWithdrawalAction, (state, result) => {
        return {...state, fiftyWithdrawal: result};
    }),
    on(findFiftyWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, fiftyWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, fiftyWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, fiftyWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalBudget: result};
    }),
);

export function fiftyWithdrawalReducer(state: FiftyWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
