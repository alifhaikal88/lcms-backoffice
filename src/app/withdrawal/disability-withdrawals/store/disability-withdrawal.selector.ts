import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectDisabilityWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.disabilityWithdrawalState);
export const selectDisabilityWithdrawalResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalResult);
export const selectDisabilityWithdrawal = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawal);
export const selectDisabilityWithdrawalTaskCount = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTaskCount);
export const selectDisabilityWithdrawalAssignedTaskResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTaskResult);
export const selectDisabilityWithdrawalPooledTaskResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTaskResult);
export const selectDisabilityWithdrawalTask = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTask);
export const selectDisabilityWithdrawalRecordResult = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalRecordResult);
export const selectDisabilityWithdrawalDocuments = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalDocuments);
export const selectDisabilityWithdrawalDocumentChecklists = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalDocumentChecklists);
export const selectDisabilityWithdrawalTransactions = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalTransactions);
export const selectDisabilityWithdrawalBudget = createSelector(selectDisabilityWithdrawalState, state => state.disabilityWithdrawalBudget);
