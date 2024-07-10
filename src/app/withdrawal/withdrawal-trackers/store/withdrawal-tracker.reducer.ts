import {Action, createReducer, on} from '@ngrx/store';
import {initState, WithdrawalTrackerState} from './withdrawal-tracker.state';
import {
    findPagedWithdrawalTrackersSuccessAction,
    findWithdrawalTrackerByUuidSuccessAction
} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.action";


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalTrackersSuccessAction, (state, result) => {
        return {...state, withdrawalTrackerResult: result};
    }),
    on(findWithdrawalTrackerByUuidSuccessAction, (state, tracker) => {
        return {...state, withdrawalTracker: tracker};
    }),
);

export function withdrawalTrackerReducer(state: WithdrawalTrackerState | undefined, action: Action) {
    return reducer(state, action);
}
