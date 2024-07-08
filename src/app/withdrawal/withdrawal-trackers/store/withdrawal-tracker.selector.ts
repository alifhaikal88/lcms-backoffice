import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from "@app/withdrawal/withdrawal.state";

export const selectWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.withdrawalTrackerState);
export const selectWithdrawalTracker = createSelector(selectWithdrawalState, state => state.withdrawalTracker);
export const selectWithdrawalTrackerResult = createSelector(selectWithdrawalState, state => state.withdrawalTrackerResult);
