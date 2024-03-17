import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectWithdrawalAmendmentState = createSelector(selectWithdrawalModuleState, state => state.withdrawalAmendmentState);
export const selectWithdrawalAmendmentResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentResult);
export const selectWithdrawalAmendmentCount = createSelector(selectWithdrawalAmendmentResult, state => state.totalSize);
export const selectWithdrawalAmendment = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendment);
export const selectWithdrawalAmendmentAssignedTaskResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTaskResult);
export const selectWithdrawalAmendmentAssignedCountTask = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentAssignedTaskCount);
export const selectWithdrawalAmendmentPooledTaskResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTaskResult);
export const selectWithdrawalAmendmentPooledCountTask = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentPooledTaskCount);
export const selectWithdrawalAmendmentTask = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTask);
export const selectWithdrawalAmendmentRecordResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentRecordResult);
