import {createSelector} from '@ngrx/store';
import {selectWithdrawalModuleState} from '@app/withdrawal/withdrawal.state';

export const selectProgramWithdrawalState = createSelector(selectWithdrawalModuleState, state => state.programWithdrawalState);
export const selectProgramWithdrawalResult = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalResult);
export const selectProgramWithdrawal = createSelector(selectProgramWithdrawalState, state => state.programWithdrawal);
export const selectProgramWithdrawalTaskCount = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalTaskCount);
export const selectProgramWithdrawalAssignedTaskResult = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalTaskResult);
export const selectProgramWithdrawalPooledTaskResult = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalTaskResult);
export const selectProgramWithdrawalTask = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalTask);
export const selectProgramWithdrawalRecordResult = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalRecordResult);
export const selectProgramWithdrawalDocuments = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalDocuments);
export const selectProgramWithdrawalDocumentChecklists = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalDocumentChecklists);
export const selectProgramWithdrawalTransactions = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalTransactions);
export const selectProgramWithdrawalBudget = createSelector(selectProgramWithdrawalState, state => state.programWithdrawalBudget);
