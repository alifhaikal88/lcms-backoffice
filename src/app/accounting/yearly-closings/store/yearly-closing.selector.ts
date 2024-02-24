import {createSelector} from '@ngrx/store';
import {selectAccountingModuleState} from '@app/accounting/accounting.state';

export const selectYearlyClosingState = createSelector(selectAccountingModuleState, state => state.yearlyClosingState);
export const selectYearlyClosingResult = createSelector(selectYearlyClosingState, state => state.yearlyClosingResult);
export const selectYearlyClosingCount = createSelector(selectYearlyClosingResult, state => state.totalSize);
export const selectYearlyClosing = createSelector(selectYearlyClosingState, state => state.yearlyClosing);
export const selectYearlyClosingAssignedTaskResult = createSelector(selectYearlyClosingState, state => state.yearlyClosingTaskResult);
export const selectYearlyClosingAssignedCountTask = createSelector(selectYearlyClosingState, state => state.yearlyClosingAssignedTaskCount);
export const selectYearlyClosingPooledTaskResult = createSelector(selectYearlyClosingState, state => state.yearlyClosingTaskResult);
export const selectYearlyClosingPooledCountTask = createSelector(selectYearlyClosingState, state => state.yearlyClosingPooledTaskCount);
export const selectYearlyClosingTask = createSelector(selectYearlyClosingState, state => state.yearlyClosingTask);
export const selectYearlyClosingRecordResult = createSelector(selectYearlyClosingState, state => state.yearlyClosingRecordResult);
// export const selectYearlyClosingTransactions = createSelector(selectYearlyClosingState, state => state.yearlyClosingTransactions);
