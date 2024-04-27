import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectDeathWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.deathWithdrawalState);
export const selectDeathWithdrawalResult = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalResult);
export const selectDeathWithdrawalCount = createSelector(selectDeathWithdrawalResult, state => state.totalSize);
export const selectDeathWithdrawal = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawal);
export const selectDeathWithdrawalAssignedTaskResult = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalTaskResult);
export const selectDeathWithdrawalAssignedCountTask = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalAssignedTaskCount);
export const selectDeathWithdrawalPooledTaskResult = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalTaskResult);
export const selectDeathWithdrawalPooledCountTask = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalPooledTaskCount);
export const selectDeathWithdrawalTask = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalTask);
export const selectDeathWithdrawalRecordResult = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalRecordResult);
export const selectDeathWithdrawalDocuments = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalDocuments);
export const selectDeathWithdrawalDocumentChecklists = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalDocumentChecklists);
export const selectDeathWithdrawalTransactions = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalTransactions);
export const selectDeathWithdrawalBeneficiaries = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalBeneficiaries);
export const selectDeathWithdrawalBudget = createSelector(selectDeathWithdrawalState, state => state.deathWithdrawalBudget);
