import {Action, createReducer, on} from '@ngrx/store';
import {
    initHajjWithdrawalTaskSummary,
} from '@app/shared/models/hajj-withdrawal.model';
import {
    countAssignedHajjWithdrawalSuccessAction,
    countPooledHajjWithdrawalSuccessAction,
    findAssignedHajjWithdrawalsSuccessAction,
    findPagedHajjWithdrawalsSuccessAction,
    findPooledHajjWithdrawalsSuccessAction,
    findRecordHajjWithdrawalsSuccessAction,
    findHajjWithdrawalByReferenceNoSuccessAction,
    findHajjWithdrawalTaskByTaskIdSuccessAction,
    loadHajjWithdrawalAction,
    newHajjWithdrawalTaskAction
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action';
import {
    initState,
    HajjWithdrawalState
} from '@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.state';


const reducer = createReducer(
    initState,
    on(findPagedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalResult: result};
    }),
    on(findAssignedHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(findPooledHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTaskResult: result};
    }),
    on(countAssignedHajjWithdrawalSuccessAction, (state, {count}) => {
        return {...state, hajjWithdrawalAssignedTaskCount: count};
    }),
    on(countPooledHajjWithdrawalSuccessAction, (state, {count}) => {
        return {...state, hajjWithdrawalPooledTaskCount: count};
    }),
    on(findHajjWithdrawalTaskByTaskIdSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalTask: result};
    }),
    on(loadHajjWithdrawalAction, (state, result) => {
        return {...state, hajjWithdrawal: result};
    }),
    on(newHajjWithdrawalTaskAction, (state, result) => {
        return {...state, hajjWithdrawalTask: initHajjWithdrawalTaskSummary};
    }),
    on(findRecordHajjWithdrawalsSuccessAction, (state, result) => {
        return {...state, hajjWithdrawalRecordResult: result};
    }),
    on(findHajjWithdrawalByReferenceNoSuccessAction, (state, result) => {
        return {...state, hajjWithdrawal: result};
    }),
);

export function hajjWithdrawalReducer(state: HajjWithdrawalState | undefined, action: Action) {
    return reducer(state, action);
}
