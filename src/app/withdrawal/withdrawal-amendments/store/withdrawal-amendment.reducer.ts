import {Action, createReducer, on} from '@ngrx/store';
import {initWithdrawalAmendmentTaskSummary,} from '@app/shared/models/withdrawal-amendment.model';
import {
    countAssignedWithdrawalAmendmentSuccessAction,
    countPooledWithdrawalAmendmentSuccessAction,
    findAssignedWithdrawalAmendmentsSuccessAction,
    findPagedWithdrawalAmendmentsSuccessAction,
    findPooledWithdrawalAmendmentsSuccessAction,
    findRecordWithdrawalAmendmentsSuccessAction,
    findWithdrawalAmendmentByReferenceNoSuccessAction,
    findWithdrawalAmendmentTaskByTaskIdSuccessAction,
    loadWithdrawalAmendmentAction,
    newWithdrawalAmendmentTaskAction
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
    on(countAssignedWithdrawalAmendmentSuccessAction, (state, {count}) => {
        return {...state, withdrawalAmendmentAssignedTaskCount: count};
    }),
    on(countPooledWithdrawalAmendmentSuccessAction, (state, {count}) => {
        return {...state, withdrawalAmendmentPooledTaskCount: count};
    }),
    on(findWithdrawalAmendmentTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentTask: result};
    }),
    on(loadWithdrawalAmendmentAction, (state, result) => {
        return {...state, withdrawalAmendment: result};
    }),
    on(newWithdrawalAmendmentTaskAction, (state, result) => {
        return {...state, withdrawalAmendmentTask: initWithdrawalAmendmentTaskSummary};
    }),
    on(findRecordWithdrawalAmendmentsSuccessAction, (state, result) => {
        return {...state, withdrawalAmendmentRecordResult: result};
    }),
    on(findWithdrawalAmendmentByReferenceNoSuccessAction, (state, result) => {
        return {...state, withdrawalAmendment: result};
    }),
);

export function withdrawalAmendmentReducer(state: WithdrawalAmendmentState | undefined, action: Action) {
    return reducer(state, action);
}
