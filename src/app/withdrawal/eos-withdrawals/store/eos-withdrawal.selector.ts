import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectEosWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.eosWithdrawalState);
export const selectEosWithdrawalResult = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalResult);
export const selectEosWithdrawal = createSelector(selectEosWithdrawalState, state => state.eosWithdrawal);
export const selectEosWithdrawalTaskCount = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalTaskCount);
export const selectEosWithdrawalAssignedTaskResult = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalTaskResult);
export const selectEosWithdrawalPooledTaskResult = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalTaskResult);
export const selectEosWithdrawalTask = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalTask);
export const selectEosWithdrawalRecordResult = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalRecordResult);
export const selectEosWithdrawalDocuments = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalDocuments);
export const selectEosWithdrawalDocumentChecklists = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalDocumentChecklists);
export const selectEosWithdrawalTransactions = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalTransactions);
export const selectEosWithdrawalBudget = createSelector(selectEosWithdrawalState, state => state.eosWithdrawalBudget);
