import {Action, createReducer, on} from '@ngrx/store';
import {
    countWithdrawalAmendmentTaskSuccessAction,
    findArchivedWithdrawalAmendmentsSuccessAction,
    findAssignedWithdrawalAmendmentsSuccessAction,
    findPagedWithdrawalAmendmentsSuccessAction,
    findPooledWithdrawalAmendmentsSuccessAction,
    findWithdrawalAmendmentByReferenceNoSuccessAction,
    findWithdrawalAmendmentTaskByTaskIdSuccessAction,
    loadWithdrawalAmendmentAction,
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.action';
import {
    initState,
    WithdrawalAmendmentState
} from '@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.state';


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalAmendmentsSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentResult: result};
    }),
    on(findAssignedWithdrawalAmendmentsSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentTaskResult: result};
    }),
    on(findPooledWithdrawalAmendmentsSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentTaskResult: result};
    }),
    on(findArchivedWithdrawalAmendmentsSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentRecordResult: result};
    }),
    on(countWithdrawalAmendmentTaskSuccessAction, (state, count) => {
        return {...state, withdrawalAmendmentTaskCount: count};
    }),
    on(findWithdrawalAmendmentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentTask: result};
    }),
    on(loadWithdrawalAmendmentAction, (state, result) => {
        return {...state, withdrawalAmendment: result};
    }),
    on(findWithdrawalAmendmentByReferenceNoSuccessAction, (state, result) => {
        return {...state, withdrawalAmendment: result};
    }),
);

export function withdrawalAmendmentReducer(state: WithdrawalAmendmentState | undefined, action: Action) {
    return reducer(state, action);
}
