import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectHousingWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.housingWithdrawalState);
export const selectHousingWithdrawalResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalResult);
export const selectHousingWithdrawalCount = createSelector(selectHousingWithdrawalResult, state => state.totalSize);
export const selectHousingWithdrawal = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawal);
export const selectHousingWithdrawalAssignedTaskResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTaskResult);
export const selectHousingWithdrawalAssignedCountTask = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalAssignedTaskCount);
export const selectHousingWithdrawalPooledTaskResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTaskResult);
export const selectHousingWithdrawalPooledCountTask = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalPooledTaskCount);
export const selectHousingWithdrawalTask = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTask);
export const selectHousingWithdrawalRecordResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalRecordResult);
export const selectHousingWithdrawalDocuments = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalDocuments);
export const selectHousingWithdrawalDocumentChecklists = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalDocumentChecklists);
export const selectHousingWithdrawalTransactions = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTransactions);
export const selectHousingWithdrawalBudget = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalBudget);
