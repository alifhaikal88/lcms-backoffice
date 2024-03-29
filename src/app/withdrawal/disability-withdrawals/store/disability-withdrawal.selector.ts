import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectDisabilityWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.disabilityWithdrawalState);
export const selectDisabilityWithdrawalResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalResult);
export const selectDisabilityWithdrawalCount = createSelector(selectDisabilityWithdrawalResult, state => state.totalSize);
export const selectDisabilityWithdrawal = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawal);
export const selectDisabilityWithdrawalAssignedTaskResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTaskResult);
export const selectDisabilityWithdrawalAssignedCountTask = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalAssignedTaskCount);
export const selectDisabilityWithdrawalPooledTaskResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTaskResult);
export const selectDisabilityWithdrawalPooledCountTask = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalPooledTaskCount);
export const selectDisabilityWithdrawalTask = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTask);
export const selectDisabilityWithdrawalRecordResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalRecordResult);
export const selectDisabilityWithdrawalDocuments = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalDocuments);
export const selectDisabilityWithdrawalDocumentChecklists = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalDocumentChecklists);
export const selectDisabilityWithdrawalTransactions = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTransactions);
export const selectDisabilityWithdrawalBudget = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalBudget);
