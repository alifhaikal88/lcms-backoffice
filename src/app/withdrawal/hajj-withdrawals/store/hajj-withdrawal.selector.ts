import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectHajjWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.hajjWithdrawalState);
export const selectHajjWithdrawalResult = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalResult);
export const selectHajjWithdrawalCount = createSelector(selectHajjWithdrawalResult, state => state.totalSize);
export const selectHajjWithdrawal = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawal);
export const selectHajjWithdrawalAssignedTaskResult = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalTaskResult);
export const selectHajjWithdrawalAssignedCountTask = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalAssignedTaskCount);
export const selectHajjWithdrawalPooledTaskResult = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalTaskResult);
export const selectHajjWithdrawalPooledCountTask = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalPooledTaskCount);
export const selectHajjWithdrawalTask = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalTask);
export const selectHajjWithdrawalRecordResult = createSelector(selectHajjWithdrawalState, state => state.hajjWithdrawalRecordResult);
