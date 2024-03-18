import {Action, createReducer, on} from '@ngrx/store';
import {initProgramWithdrawalTaskSummary,} from '@app/shared/models/program-withdrawal.model';
import {
    countAssignedProgramWithdrawalSuccessAction,
    countPooledProgramWithdrawalSuccessAction,
    findAssignedProgramWithdrawalsSuccessAction,
    findPagedProgramWithdrawalsSuccessAction,
    findPooledProgramWithdrawalsSuccessAction,
    findProgramWithdrawalByReferenceNoSuccessAction,
    findProgramWithdrawalTaskByTaskIdSuccessAction,
    findRecordProgramWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadProgramWithdrawalAction,
    newProgramWithdrawalTaskAction
} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.action';
import {initState, ProgramWithdrawalState} from '@app/withdrawal/program-withdrawals/store/program-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalResult: result};
    }),
    on(findAssignedProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalTaskResult: result};
    }),
    on(findPooledProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalTaskResult: result};
    }),
    on(countAssignedProgramWithdrawalSuccessAction, (state, {count}) => {
        return {...state, programWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledProgramWithdrawalSuccessAction, (state, {count}) => {
        return {...state, programWithdrawalPooledTaskCount: count};
    }),
    on(findProgramWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, programWithdrawalTask: result};
    }),
    on(loadProgramWithdrawalAction, (state, result) => {
        return {...state, programWithdrawal: result};
    }),
    on(newProgramWithdrawalTaskAction, (state, result) => {
        return {...state, programWithdrawalTask: initProgramWithdrawalTaskSummary};
    }),
    on(findRecordProgramWithdrawalsSuccessAction, (state, result) => {
        return {...state, programWithdrawalRecordResult: result};
    }),
    on(findProgramWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, programWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, programWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, programWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, programWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, programWithdrawalBudget: result};
    }),
);

export function programWithdrawalReducer(state: ProgramWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
