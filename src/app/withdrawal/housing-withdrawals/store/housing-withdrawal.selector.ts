import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectHousingWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.housingWithdrawalState);
export const selectHousingWithdrawalResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalResult);
export const selectHousingWithdrawal = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawal);
export const selectHousingWithdrawalTaskCount = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTaskCount);
export const selectHousingWithdrawalAssignedTaskResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTaskResult);
export const selectHousingWithdrawalPooledTaskResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTaskResult);
export const selectHousingWithdrawalTask = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTask);
export const selectHousingWithdrawalRecordResult = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalRecordResult);
export const selectHousingWithdrawalDocuments = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalDocuments);
export const selectHousingWithdrawalDocumentChecklists = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalDocumentChecklists);
export const selectHousingWithdrawalTransactions = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalTransactions);
export const selectHousingWithdrawalBudget = createSelector(selectHousingWithdrawalState, state => state.housingWithdrawalBudget);
