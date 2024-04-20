import {createSelector} from '@ngrx/store';
import {selectDividendModuleState} from '@app/dividend/dividend.state';

export const selectDividendCalculationState = createSelector(selectDividendModuleState, state => state.dividendCalculationState);
export const selectDividendCalculationResult = createSelector(selectDividendCalculationState, state => state.dividendCalculationResult);
export const selectDividendCalculationCount = createSelector(selectDividendCalculationResult, state => state.totalSize);
export const selectDividendCalculation = createSelector(selectDividendCalculationState, state => state.dividendCalculation);
export const selectDividendCalculationTaskCount = createSelector(selectDividendCalculationState, state => state.dividendCalculationTaskCount);
export const selectDividendCalculationAssignedTaskResult = createSelector(selectDividendCalculationState, state => state.dividendCalculationTaskResult);
export const selectDividendCalculationPooledTaskResult = createSelector(selectDividendCalculationState, state => state.dividendCalculationTaskResult);
export const selectDividendCalculationTask = createSelector(selectDividendCalculationState, state => state.dividendCalculationTask);
export const selectDividendCalculationRecordResult = createSelector(selectDividendCalculationState, state => state.dividendCalculationRecordResult);
export const selectDividendCalculationCandidates = createSelector(selectDividendCalculationState, state => state.dividendCalculationCandidates);
export const selectDividendCalculationCandidateSummaries = createSelector(selectDividendCalculationState, state => state.dividendCalculationCandidateSummaries);
export const selectDividendCalculationPayoutSummaries = createSelector(selectDividendCalculationState, state => state.dividendCalculationPayoutSummaries);
export const selectDividendCalculationOptions = createSelector(selectDividendCalculationState, state => state.dividendCalculationOptions);
