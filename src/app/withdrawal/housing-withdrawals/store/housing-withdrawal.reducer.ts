import {Action, createReducer, on} from '@ngrx/store';
import {initHousingWithdrawalTaskSummary,} from '@app/shared/models/housing-withdrawal.model';
import {
    countHousingWithdrawalTaskSuccessAction,
    findArchivedHousingWithdrawalsSuccessAction,
    findAssignedHousingWithdrawalsSuccessAction,
    findHousingWithdrawalByReferenceNoSuccessAction,
    findHousingWithdrawalTaskByTaskIdSuccessAction,
    findPagedHousingWithdrawalsSuccessAction,
    findPooledHousingWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadHousingWithdrawalAction,
} from '@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action';
import {HousingWithdrawalState, initState} from '@app/withdrawal/housing-withdrawals/store/housing-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalResult: result};
    }),
    on(findAssignedHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTaskResult: result};
    }),
    on(findPooledHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTaskResult: result};
    }),
    on(findArchivedHousingWithdrawalsSuccessAction, (state, result) => {
        return {...state, housingWithdrawalRecordResult: result};
    }),
    on(countHousingWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, housingWithdrawalTaskCount: count};
    }),
    on(findHousingWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, housingWithdrawalTask: result};
    }),
    on(loadHousingWithdrawalAction, (state, result) => {
        return {...state, housingWithdrawal: result};
    }),
    on(findHousingWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, housingWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, housingWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, housingWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, housingWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, housingWithdrawalBudget: result};
    }),
);

export function housingWithdrawalReducer(state: HousingWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
