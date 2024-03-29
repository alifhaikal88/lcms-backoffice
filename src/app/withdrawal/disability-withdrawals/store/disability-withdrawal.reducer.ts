import {Action, createReducer, on} from '@ngrx/store';
import {initDisabilityWithdrawalTaskSummary,} from '@app/shared/models/disability-withdrawal.model';
import {
    countAssignedDisabilityWithdrawalSuccessAction,
    countPooledDisabilityWithdrawalSuccessAction,
    findAssignedDisabilityWithdrawalsSuccessAction,
    findDisabilityWithdrawalByReferenceNoSuccessAction,
    findDisabilityWithdrawalTaskByTaskIdSuccessAction,
    findPagedDisabilityWithdrawalsSuccessAction,
    findPooledDisabilityWithdrawalsSuccessAction,
    findRecordDisabilityWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadDisabilityWithdrawalAction,
    newDisabilityWithdrawalTaskAction
} from '@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action';
import {
    DisabilityWithdrawalState,
    initState
} from '@app/withdrawal/disability-withdrawals/store/disability-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedDisabilityWithdrawalsSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalResult: result};
    }),
    on(findAssignedDisabilityWithdrawalsSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalTaskResult: result};
    }),
    on(findPooledDisabilityWithdrawalsSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalTaskResult: result};
    }),
    on(countAssignedDisabilityWithdrawalSuccessAction, (state, {count}) => {
        return {...state, disabilityWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledDisabilityWithdrawalSuccessAction, (state, {count}) => {
        return {...state, disabilityWithdrawalPooledTaskCount: count};
    }),
    on(findDisabilityWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalTask: result};
    }),
    on(loadDisabilityWithdrawalAction, (state, result) => {
        return {...state, disabilityWithdrawal: result};
    }),
    on(newDisabilityWithdrawalTaskAction, (state, result) => {
        return {...state, disabilityWithdrawalTask: initDisabilityWithdrawalTaskSummary};
    }),
    on(findRecordDisabilityWithdrawalsSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalRecordResult: result};
    }),
    on(findDisabilityWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, disabilityWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, disabilityWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, disabilityWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, disabilityWithdrawalBudget: result};
    }),
);

export function disabilityWithdrawalReducer(state: DisabilityWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
