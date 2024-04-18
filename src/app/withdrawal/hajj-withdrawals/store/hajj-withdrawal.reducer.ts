import {Action, createReducer, on} from '@ngrx/store';
import {initHajjWithdrawalTaskSummary,} from '@app/shared/models/hajj-withdrawal.model';
import {
    countHajjWithdrawalTaskSuccessAction, findArchivedHajjWithdrawalsSuccessAction,
    findAssignedHajjWithdrawalsSuccessAction,
    findHajjWithdrawalByReferenceNoSuccessAction,
    findHajjWithdrawalTaskByTaskIdSuccessAction,
    findPagedHajjWithdrawalsSuccessAction,
    findPooledHajjWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadHajjWithdrawalAction,
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';
import {HajjWithdrawalState, initState} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalResult: result};
    }),
    on(findAssignedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(findPooledHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(findArchivedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalRecordResult: result};
    }),
    on(countHajjWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, hajjWithdrawalTaskCount: count};
    }),
    on(findHajjWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTask: result};
    }),
    on(loadHajjWithdrawalAction, (state, result) => {
        return {...state, hajjWithdrawal: result};
    }),
    on(findHajjWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, hajjWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, hajjWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, hajjWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, hajjWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalBudget: result};
    }),
);

export function hajjWithdrawalReducer(state: HajjWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
