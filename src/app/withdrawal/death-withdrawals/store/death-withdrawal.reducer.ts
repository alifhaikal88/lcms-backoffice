import {Action, createReducer, on} from '@ngrx/store';
import {initDeathWithdrawalTaskSummary,} from '@app/shared/models/death-withdrawal.model';
import {
    countDeathWithdrawalTaskSuccessAction, findArchivedDeathWithdrawalsSuccessAction,
    findAssignedDeathWithdrawalsSuccessAction,
    findDeathWithdrawalBeneficiariesSuccessAction,
    findDeathWithdrawalByReferenceNoSuccessAction,
    findDeathWithdrawalTaskByTaskIdSuccessAction,
    findPagedDeathWithdrawalsSuccessAction,
    findPooledDeathWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadDeathWithdrawalAction,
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
    on(findArchivedDeathWithdrawalsSuccessAction, (state, result) => {
        return {...state, deathWithdrawalRecordResult: result};
    }),
    on(countDeathWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, deathWithdrawalTaskCount: count};
    }),
    on(findDeathWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, deathWithdrawalTask: result};
    }),
    on(loadDeathWithdrawalAction, (state, result) => {
        return {...state, deathWithdrawal: result};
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
