import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectWithdrawalCancellationState = createSelector(selectWithdrawalModuleState, state => state.withdrawalCancellationState);
export const selectWithdrawalCancellationResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationResult);
export const selectWithdrawalCancellationCount = createSelector(selectWithdrawalCancellationResult, state => state.totalSize);
export const selectWithdrawalCancellation = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellation);
export const selectWithdrawalCancellationAssignedTaskResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTaskResult);
export const selectWithdrawalCancellationAssignedCountTask = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationAssignedTaskCount);
export const selectWithdrawalCancellationPooledTaskResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTaskResult);
export const selectWithdrawalCancellationPooledCountTask = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationPooledTaskCount);
export const selectWithdrawalCancellationTask = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTask);
export const selectWithdrawalCancellationRecordResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationRecordResult);
