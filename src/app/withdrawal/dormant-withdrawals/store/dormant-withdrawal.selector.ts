import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectDormantWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.dormantWithdrawalState);
export const selectDormantWithdrawalResult = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalResult);
export const selectDormantWithdrawalCount = createSelector(selectDormantWithdrawalResult, state => state.totalSize);
export const selectDormantWithdrawal = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawal);
export const selectDormantWithdrawalAssignedTaskResult = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalTaskResult);
export const selectDormantWithdrawalAssignedCountTask = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalAssignedTaskCount);
export const selectDormantWithdrawalPooledTaskResult = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalTaskResult);
export const selectDormantWithdrawalPooledCountTask = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalPooledTaskCount);
export const selectDormantWithdrawalTask = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalTask);
export const selectDormantWithdrawalRecordResult = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalRecordResult);
export const selectDormantWithdrawalDocuments = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalDocuments);
export const selectDormantWithdrawalDocumentChecklists = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalDocumentChecklists);
export const selectDormantWithdrawalTransactions = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalTransactions);
export const selectDormantWithdrawalBudget = createSelector(selectDormantWithdrawalState, state => state.dormantWithdrawalBudget);
