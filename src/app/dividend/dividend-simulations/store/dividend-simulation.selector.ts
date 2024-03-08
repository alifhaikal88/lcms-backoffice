import {createSelector} from '@ngrx/store';
import {selectDividendModuleState} from '@app/dividend/dividend.state';

export const selectDividendSimulationState = createSelector(selectDividendModuleState, state => state.dividendSimulationState);
export const selectDividendSimulationResult = createSelector(selectDividendSimulationState, state => state.dividendSimulationResult);
export const selectDividendSimulationCount = createSelector(selectDividendSimulationResult, state => state.totalSize);
export const selectDividendSimulation = createSelector(selectDividendSimulationState, state => state.dividendSimulation);
export const selectDividendSimulationAssignedTaskResult = createSelector(selectDividendSimulationState, state => state.dividendSimulationTaskResult);
export const selectDividendSimulationAssignedCountTask = createSelector(selectDividendSimulationState, state => state.dividendSimulationAssignedTaskCount);
export const selectDividendSimulationPooledTaskResult = createSelector(selectDividendSimulationState, state => state.dividendSimulationTaskResult);
export const selectDividendSimulationPooledCountTask = createSelector(selectDividendSimulationState, state => state.dividendSimulationPooledTaskCount);
export const selectDividendSimulationTask = createSelector(selectDividendSimulationState, state => state.dividendSimulationTask);
export const selectDividendSimulationRecordResult = createSelector(selectDividendSimulationState, state => state.dividendSimulationRecordResult);
export const selectDividendSimulationOptions = createSelector(selectDividendSimulationState, state => state.dividendSimulationOptions);
