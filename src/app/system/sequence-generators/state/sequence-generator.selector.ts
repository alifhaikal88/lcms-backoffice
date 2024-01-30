import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from '@app/system/system.state';

export const selectSequenceGeneratorState = createSelector(selectSystemModuleState, state => state.sequenceGeneratorState);
export const selectSequenceGeneratorResult = createSelector(selectSequenceGeneratorState, state => state.sequenceGeneratorResult);
export const selectSequenceGenerators = createSelector(selectSequenceGeneratorState, state => state.sequenceGenerators);
export const selectSequenceGenerator = createSelector(selectSequenceGeneratorState, state => state.sequenceGenerator);
