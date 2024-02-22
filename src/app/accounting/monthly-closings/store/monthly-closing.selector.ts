import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectMonthlyClosingState = createSelector(selectAccountingModuleState, state => state.monthlyClosingState);
export const selectMonthlyClosingResult = createSelector(selectMonthlyClosingState, state => state.monthlyClosingResult);
export const selectMonthlyClosingCount = createSelector(selectMonthlyClosingResult, state => state.totalSize);
export const selectMonthlyClosing = createSelector(selectMonthlyClosingState, state => state.monthlyClosing);
export const selectMonthlyClosingAssignedTaskResult = createSelector(selectMonthlyClosingState, state => state.monthlyClosingTaskResult);
export const selectMonthlyClosingAssignedCountTask = createSelector(selectMonthlyClosingState, state => state.monthlyClosingAssignedTaskCount);
export const selectMonthlyClosingPooledTaskResult = createSelector(selectMonthlyClosingState, state => state.monthlyClosingTaskResult);
export const selectMonthlyClosingPooledCountTask = createSelector(selectMonthlyClosingState, state => state.monthlyClosingPooledTaskCount);
export const selectMonthlyClosingTask = createSelector(selectMonthlyClosingState, state => state.monthlyClosingTask);
export const selectMonthlyClosingRecordResult = createSelector(selectMonthlyClosingState, state => state.monthlyClosingRecordResult);
// export const selectMonthlyClosingTransactions = createSelector(selectMonthlyClosingState, state => state.monthlyClosingTransactions);
