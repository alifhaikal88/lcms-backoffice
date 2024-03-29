import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectFiftyWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.fiftyWithdrawalState);
export const selectFiftyWithdrawalResult = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalResult);
export const selectFiftyWithdrawalCount = createSelector(selectFiftyWithdrawalResult, state => state.totalSize);
export const selectFiftyWithdrawal = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawal);
export const selectFiftyWithdrawalAssignedTaskResult = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalTaskResult);
export const selectFiftyWithdrawalAssignedCountTask = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalAssignedTaskCount);
export const selectFiftyWithdrawalPooledTaskResult = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalTaskResult);
export const selectFiftyWithdrawalPooledCountTask = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalPooledTaskCount);
export const selectFiftyWithdrawalTask = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalTask);
export const selectFiftyWithdrawalRecordResult = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalRecordResult);
export const selectFiftyWithdrawalDocuments = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalDocuments);
export const selectFiftyWithdrawalDocumentChecklists = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalDocumentChecklists);
export const selectFiftyWithdrawalTransactions = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalTransactions);
export const selectFiftyWithdrawalBudget = createSelector(selectFiftyWithdrawalState, state => state.fiftyWithdrawalBudget);
