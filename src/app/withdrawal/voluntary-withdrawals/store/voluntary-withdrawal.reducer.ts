import {Action, createReducer, on} from '@ngrx/store';
import {initVoluntaryWithdrawalTaskSummary,} from '@app/shared/models/voluntary-withdrawal.model';
import {
    countAssignedVoluntaryWithdrawalSuccessAction,
    countPooledVoluntaryWithdrawalSuccessAction,
    findAssignedVoluntaryWithdrawalsSuccessAction,
    findPagedVoluntaryWithdrawalsSuccessAction,
    findPooledVoluntaryWithdrawalsSuccessAction,
    findRecordVoluntaryWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findVoluntaryWithdrawalByReferenceNoSuccessAction,
    findVoluntaryWithdrawalTaskByTaskIdSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadVoluntaryWithdrawalAction,
    newVoluntaryWithdrawalTaskAction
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
    on(countAssignedVoluntaryWithdrawalSuccessAction, (state, {count}) => {
        return {...state, voluntaryWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledVoluntaryWithdrawalSuccessAction, (state, {count}) => {
        return {...state, voluntaryWithdrawalPooledTaskCount: count};
    }),
    on(findVoluntaryWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalTask: result};
    }),
    on(loadVoluntaryWithdrawalAction, (state, result) => {
        return {...state, voluntaryWithdrawal: result};
    }),
    on(newVoluntaryWithdrawalTaskAction, (state, result) => {
        return {...state, voluntaryWithdrawalTask: initVoluntaryWithdrawalTaskSummary};
    }),
    on(findRecordVoluntaryWithdrawalsSuccessAction, (state, result) => {
        return {...state, voluntaryWithdrawalRecordResult: result};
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
