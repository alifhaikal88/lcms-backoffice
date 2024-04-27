import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectVoluntaryWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.voluntaryWithdrawalState);
export const selectVoluntaryWithdrawalResult = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalResult);
export const selectVoluntaryWithdrawal = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawal);
export const selectVoluntaryWithdrawalAssignedTaskResult = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalTaskResult);
export const selectVoluntaryWithdrawalTaskCount = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalTaskCount);
export const selectVoluntaryWithdrawalPooledTaskResult = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalTaskResult);
export const selectVoluntaryWithdrawalTask = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalTask);
export const selectVoluntaryWithdrawalRecordResult = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalRecordResult);
export const selectVoluntaryWithdrawalDocuments = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalDocuments);
export const selectVoluntaryWithdrawalDocumentChecklists = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalDocumentChecklists);
export const selectVoluntaryWithdrawalTransactions = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalTransactions);
export const selectVoluntaryWithdrawalBudget = createSelector(selectVoluntaryWithdrawalState, state => state.voluntaryWithdrawalBudget);
