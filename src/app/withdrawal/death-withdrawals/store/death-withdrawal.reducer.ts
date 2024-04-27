import {Action, createReducer, on} from '@ngrx/store';
import {initDeathWithdrawalTaskSummary,} from '@app/shared/models/death-withdrawal.model';
import {
    countAssignedDeathWithdrawalSuccessAction,
    countPooledDeathWithdrawalSuccessAction,
    findAssignedDeathWithdrawalsSuccessAction,
    findDeathWithdrawalBeneficiariesAction,
    findDeathWithdrawalBeneficiariesSuccessAction,
    findDeathWithdrawalByReferenceNoSuccessAction,
    findDeathWithdrawalTaskByTaskIdSuccessAction,
    findPagedDeathWithdrawalsSuccessAction,
    findPooledDeathWithdrawalsSuccessAction,
    findRecordDeathWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadDeathWithdrawalAction,
    newDeathWithdrawalTaskAction
} from '@app/withdrawal/death-withdrawals/store/death-withdrawal.action';
import {DeathWithdrawalState, initState} from '@app/withdrawal/death-withdrawals/store/death-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedDeathWithdrawalsSuccessAction, (state, result) => {
        return {...state, deathWithdrawalResult: result};
    }),
    on(findAssignedDeathWithdrawalsSuccessAction, (state, result) => {
        return {...state, deathWithdrawalTaskResult: result};
    }),
    on(findPooledDeathWithdrawalsSuccessAction, (state, result) => {
        return {...state, deathWithdrawalTaskResult: result};
    }),
    on(countAssignedDeathWithdrawalSuccessAction, (state, {count}) => {
        return {...state, deathWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledDeathWithdrawalSuccessAction, (state, {count}) => {
        return {...state, deathWithdrawalPooledTaskCount: count};
    }),
    on(findDeathWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, deathWithdrawalTask: result};
    }),
    on(loadDeathWithdrawalAction, (state, result) => {
        return {...state, deathWithdrawal: result};
    }),
    on(newDeathWithdrawalTaskAction, (state, result) => {
        return {...state, deathWithdrawalTask: initDeathWithdrawalTaskSummary};
    }),
    on(findRecordDeathWithdrawalsSuccessAction, (state, result) => {
        return {...state, deathWithdrawalRecordResult: result};
    }),
    on(findDeathWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, deathWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, deathWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, deathWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, deathWithdrawalTransactions: transactions};
    }),
    on(findDeathWithdrawalBeneficiariesSuccessAction, (state, {beneficiaries}) => {
        return {...state, deathWithdrawalBeneficiaries: beneficiaries};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, deathWithdrawalBudget: result};
    }),
);

export function deathWithdrawalReducer(state: DeathWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
