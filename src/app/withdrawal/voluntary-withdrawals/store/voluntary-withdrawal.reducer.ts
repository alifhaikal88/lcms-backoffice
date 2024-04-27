import {Action, createReducer, on} from '@ngrx/store';
import {initVoluntaryWithdrawalTaskSummary,} from '@app/shared/models/voluntary-withdrawal.model';
import {
    countVoluntaryWithdrawalTaskSuccessAction, findArchivedVoluntaryWithdrawalsSuccessAction,
    findAssignedVoluntaryWithdrawalsSuccessAction,
    findPagedVoluntaryWithdrawalsSuccessAction,
    findPooledVoluntaryWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findVoluntaryWithdrawalByReferenceNoSuccessAction,
    findVoluntaryWithdrawalTaskByTaskIdSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadVoluntaryWithdrawalAction,
} from '@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action';
import {
    initState,
    VoluntaryWithdrawalState
} from '@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedVoluntaryWithdrawalsSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalResult: result};
    }),
    on(findAssignedVoluntaryWithdrawalsSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalTaskResult: result};
    }),
    on(findPooledVoluntaryWithdrawalsSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalTaskResult: result};
    }),
    on(findArchivedVoluntaryWithdrawalsSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalRecordResult: result};
    }),
    on(countVoluntaryWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, voluntaryWithdrawalTaskCount: count};
    }),
    on(findVoluntaryWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalTask: result};
    }),
    on(loadVoluntaryWithdrawalAction, (state, result) => {
        return {...state, voluntaryWithdrawal: result};
    }),
    on(findVoluntaryWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, voluntaryWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, voluntaryWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, voluntaryWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalBudget: result};
    }),
);

export function voluntaryWithdrawalReducer(state: VoluntaryWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
