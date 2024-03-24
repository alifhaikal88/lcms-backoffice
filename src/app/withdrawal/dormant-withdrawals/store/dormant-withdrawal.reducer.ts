import {Action, createReducer, on} from '@ngrx/store';
import {initDormantWithdrawalTaskSummary,} from '@app/shared/models/dormant-withdrawal.model';
import {
    countAssignedDormantWithdrawalSuccessAction,
    countPooledDormantWithdrawalSuccessAction,
    findAssignedDormantWithdrawalsSuccessAction,
    findDormantWithdrawalByReferenceNoSuccessAction,
    findDormantWithdrawalTaskByTaskIdSuccessAction,
    findPagedDormantWithdrawalsSuccessAction,
    findPooledDormantWithdrawalsSuccessAction,
    findRecordDormantWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadDormantWithdrawalAction,
    newDormantWithdrawalTaskAction
} from '@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action';
import {
    DormantWithdrawalState,
    initState
} from '@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedDormantWithdrawalsSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalResult: result};
    }),
    on(findAssignedDormantWithdrawalsSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalTaskResult: result};
    }),
    on(findPooledDormantWithdrawalsSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalTaskResult: result};
    }),
    on(countAssignedDormantWithdrawalSuccessAction, (state, {count}) => {
        return {...state, dormantWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledDormantWithdrawalSuccessAction, (state, {count}) => {
        return {...state, dormantWithdrawalPooledTaskCount: count};
    }),
    on(findDormantWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalTask: result};
    }),
    on(loadDormantWithdrawalAction, (state, result) => {
        return {...state, dormantWithdrawal: result};
    }),
    on(newDormantWithdrawalTaskAction, (state, result) => {
        return {...state, dormantWithdrawalTask: initDormantWithdrawalTaskSummary};
    }),
    on(findRecordDormantWithdrawalsSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalRecordResult: result};
    }),
    on(findDormantWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, dormantWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, dormantWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, dormantWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, dormantWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, dormantWithdrawalBudget: result};
    }),
);

export function dormantWithdrawalReducer(state: DormantWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
