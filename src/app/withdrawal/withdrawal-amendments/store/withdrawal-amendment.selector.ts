import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectWithdrawalAmendmentState = createSelector(selectWithdrawalModuleState, state => state.withdrawalAmendmentState);
export const selectWithdrawalAmendmentResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentResult);
export const selectWithdrawalAmendment = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendment);
export const selectWithdrawalAmendmentTaskCount = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTaskCount);
export const selectWithdrawalAmendmentAssignedTaskResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTaskResult);
export const selectWithdrawalAmendmentPooledTaskResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTaskResult);
export const selectWithdrawalAmendmentTask = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentTask);
export const selectWithdrawalAmendmentRecordResult = createSelector(selectWithdrawalAmendmentState, state => state.withdrawalAmendmentRecordResult);
