import {Action, createReducer, on} from '@ngrx/store';
import {initFiftyWithdrawalTaskSummary,} from '@app/shared/models/fifty-withdrawal.model';
import {
    countAssignedFiftyWithdrawalSuccessAction,
    countPooledFiftyWithdrawalSuccessAction,
    findAssignedFiftyWithdrawalsSuccessAction,
    findFiftyWithdrawalByReferenceNoSuccessAction,
    findFiftyWithdrawalTaskByTaskIdSuccessAction,
    findPagedFiftyWithdrawalsSuccessAction,
    findPooledFiftyWithdrawalsSuccessAction,
    findRecordFiftyWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadFiftyWithdrawalAction,
    newFiftyWithdrawalTaskAction
} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.action';
import {
    FiftyWithdrawalState,
    initState
} from '@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.state';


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
    on(countAssignedFiftyWithdrawalSuccessAction, (state, {count}) => {
        return {...state, fiftyWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledFiftyWithdrawalSuccessAction, (state, {count}) => {
        return {...state, fiftyWithdrawalPooledTaskCount: count};
    }),
    on(findFiftyWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalTask: result};
    }),
    on(loadFiftyWithdrawalAction, (state, result) => {
        return {...state, fiftyWithdrawal: result};
    }),
    on(newFiftyWithdrawalTaskAction, (state, result) => {
        return {...state, fiftyWithdrawalTask: initFiftyWithdrawalTaskSummary};
    }),
    on(findRecordFiftyWithdrawalsSuccessAction, (state, result) => {
        return {...state, fiftyWithdrawalRecordResult: result};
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
