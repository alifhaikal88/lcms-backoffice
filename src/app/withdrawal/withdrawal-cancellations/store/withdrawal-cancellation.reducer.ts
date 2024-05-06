import {Action, createReducer, on} from '@ngrx/store';
import {
    countWithdrawalCancellationTaskSuccessAction,
    findArchivedWithdrawalCancellationsSuccessAction,
    findAssignedWithdrawalCancellationsSuccessAction,
    findPagedWithdrawalCancellationsSuccessAction,
    findPooledWithdrawalCancellationsSuccessAction,
    findWithdrawalCancellationByReferenceNoSuccessAction,
    findWithdrawalCancellationTaskByTaskIdSuccessAction,
    loadWithdrawalCancellationAction,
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
    on(findArchivedWithdrawalCancellationsSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationRecordResult: result};
    }),
    on(countWithdrawalCancellationTaskSuccessAction, (state, count) => {
        return {...state, withdrawalCancellationTaskCount: count};
    }),
    on(findWithdrawalCancellationTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, withdrawalCancellationTask: result};
    }),
    on(loadWithdrawalCancellationAction, (state, result) => {
        return {...state, withdrawalCancellation: result};
    }),
    on(findWithdrawalCancellationByReferenceNoSuccessAction, (state, result) => {
        return {...state, withdrawalCancellation: result};
    }),
);

export function withdrawalCancellationReducer(state: WithdrawalCancellationState | undefined, action: Action) {
    return reducer(state, action);
}
