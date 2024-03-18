import {Action, createReducer, on} from '@ngrx/store';
import {initEducationWithdrawalTaskSummary,} from '@app/shared/models/education-withdrawal.model';
import {
    countAssignedEducationWithdrawalSuccessAction,
    countPooledEducationWithdrawalSuccessAction,
    findAssignedEducationWithdrawalsSuccessAction,
    findEducationWithdrawalByReferenceNoSuccessAction,
    findEducationWithdrawalTaskByTaskIdSuccessAction,
    findPagedEducationWithdrawalsSuccessAction,
    findPooledEducationWithdrawalsSuccessAction,
    findRecordEducationWithdrawalsSuccessAction,
    findTodayWithdrawalBudgetSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadEducationWithdrawalAction,
    newEducationWithdrawalTaskAction
} from '@app/withdrawal/education-withdrawals/store/education-withdrawal.action';
import {
    EducationWithdrawalState,
    initState
} from '@app/withdrawal/education-withdrawals/store/education-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalResult: result};
    }),
    on(findAssignedEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTaskResult: result};
    }),
    on(findPooledEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTaskResult: result};
    }),
    on(countAssignedEducationWithdrawalSuccessAction, (state, {count}) => {
        return {...state, educationWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledEducationWithdrawalSuccessAction, (state, {count}) => {
        return {...state, educationWithdrawalPooledTaskCount: count};
    }),
    on(findEducationWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTask: result};
    }),
    on(loadEducationWithdrawalAction, (state, result) => {
        return {...state, educationWithdrawal: result};
    }),
    on(newEducationWithdrawalTaskAction, (state, result) => {
        return {...state, educationWithdrawalTask: initEducationWithdrawalTaskSummary};
    }),
    on(findRecordEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalRecordResult: result};
    }),
    on(findEducationWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, educationWithdrawal: result};
    }),
    on(findWithdrawalDocumentsSuccessAction, (state, {documents}) => {
        return {...state, educationWithdrawalDocuments: documents};
    }),
    on(findWithdrawalDocumentChecklistsSuccessAction, (state, {checklists}) => {
        return {...state, educationWithdrawalDocumentChecklists: checklists};
    }),
    on(findWithdrawalTransactionsSuccessAction, (state, {transactions}) => {
        return {...state, educationWithdrawalTransactions: transactions};
    }),
    on(findTodayWithdrawalBudgetSuccessAction, (state, result) => {
        return {...state, educationWithdrawalBudget: result};
    }),
);

export function educationWithdrawalReducer(state: EducationWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
