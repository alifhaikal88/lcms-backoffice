import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectEducationWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.educationWithdrawalState);
export const selectEducationWithdrawalResult = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalResult);
export const selectEducationWithdrawal = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawal);
export const selectEducationWithdrawalTaskCount = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalTaskCount);
export const selectEducationWithdrawalAssignedTaskResult = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalTaskResult);
export const selectEducationWithdrawalPooledTaskResult = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalTaskResult);
export const selectEducationWithdrawalTask = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalTask);
export const selectEducationWithdrawalRecordResult = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalRecordResult);
export const selectEducationWithdrawalDocuments = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalDocuments);
export const selectEducationWithdrawalDocumentChecklists = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalDocumentChecklists);
export const selectEducationWithdrawalTransactions = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalTransactions);
export const selectEducationWithdrawalBudget = createSelector(selectEducationWithdrawalState, state => state.educationWithdrawalBudget);
