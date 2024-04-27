import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectWithdrawalCancellationState = createSelector(selectWithdrawalModuleState, state => state.withdrawalCancellationState);
export const selectWithdrawalCancellationResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationResult);
export const selectWithdrawalCancellation = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellation);
export const selectWithdrawalCancellationTaskCount = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTaskCount);
export const selectWithdrawalCancellationAssignedTaskResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTaskResult);
export const selectWithdrawalCancellationPooledTaskResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTaskResult);
export const selectWithdrawalCancellationTask = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationTask);
export const selectWithdrawalCancellationRecordResult = createSelector(selectWithdrawalCancellationState, state => state.withdrawalCancellationRecordResult);
