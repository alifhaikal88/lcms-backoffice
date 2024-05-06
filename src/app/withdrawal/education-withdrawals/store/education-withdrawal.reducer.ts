import {Action, createReducer, on} from '@ngrx/store';
import {
    countEducationWithdrawalTaskSuccessAction,
    findArchivedEducationWithdrawalsSuccessAction,
    findAssignedEducationWithdrawalsSuccessAction,
    findEducationWithdrawalByReferenceNoSuccessAction,
    findEducationWithdrawalTaskByTaskIdSuccessAction,
    findPagedEducationWithdrawalsSuccessAction,
    findPooledEducationWithdrawalsSuccessAction,
    findWithdrawalDocumentChecklistsSuccessAction,
    findWithdrawalDocumentsSuccessAction,
    findWithdrawalTransactionsSuccessAction,
    loadEducationWithdrawalAction,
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
    on(findArchivedEducationWithdrawalsSuccessAction, (state, result) => {
        return {...state, educationWithdrawalRecordResult: result};
    }),
    on(countEducationWithdrawalTaskSuccessAction, (state, count) => {
        return {...state, educationWithdrawalTaskCount: count};
    }),
    on(findEducationWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, educationWithdrawalTask: result};
    }),
    on(loadEducationWithdrawalAction, (state, result) => {
        return {...state, educationWithdrawal: result};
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
);

export function educationWithdrawalReducer(state: EducationWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
