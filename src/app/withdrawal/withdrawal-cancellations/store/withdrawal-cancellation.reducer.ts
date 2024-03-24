import {Action, createReducer, on} from '@ngrx/store';
import {initWithdrawalCancellationTaskSummary,} from '@app/shared/models/withdrawal-cancellation.model';
import {
    countAssignedWithdrawalCancellationSuccessAction,
    countPooledWithdrawalCancellationSuccessAction,
    findAssignedWithdrawalCancellationsSuccessAction,
    findPagedWithdrawalCancellationsSuccessAction,
    findPooledWithdrawalCancellationsSuccessAction,
    findRecordWithdrawalCancellationsSuccessAction,
    findWithdrawalCancellationByReferenceNoSuccessAction,
    findWithdrawalCancellationTaskByTaskIdSuccessAction,
    loadWithdrawalCancellationAction,
    newWithdrawalCancellationTaskAction
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.action';
import {
    initState,
    WithdrawalCancellationState
} from '@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.state';


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalCancellationsSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationResult: result};
    }),
    on(findAssignedWithdrawalCancellationsSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationTaskResult: result};
    }),
    on(findPooledWithdrawalCancellationsSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationTaskResult: result};
    }),
    on(countAssignedWithdrawalCancellationSuccessAction, (state, {count}) => {
        return {...state, withdrawalCancellationAssignedTaskCount: count};
    }),
    on(countPooledWithdrawalCancellationSuccessAction, (state, {count}) => {
        return {...state, withdrawalCancellationPooledTaskCount: count};
    }),
    on(findWithdrawalCancellationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationTask: result};
    }),
    on(loadWithdrawalCancellationAction, (state, result) => {
        return {...state, withdrawalCancellation: result};
    }),
    on(newWithdrawalCancellationTaskAction, (state, result) => {
        return {...state, withdrawalCancellationTask: initWithdrawalCancellationTaskSummary};
    }),
    on(findRecordWithdrawalCancellationsSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationRecordResult: result};
    }),
    on(findWithdrawalCancellationByReferenceNoSuccessAction, (state, result) => {
        return {...state, withdrawalCancellation: result};
    }),
);

export function withdrawalCancellationReducer(state: WithdrawalCancellationState | undefined, action: Action) {
    return reducer(state, action);
}
