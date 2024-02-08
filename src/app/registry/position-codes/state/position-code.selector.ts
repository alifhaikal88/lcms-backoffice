import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectPositionCodeState = createSelector(selectRegistryModuleState, state => state.positionCodeState);
export const selectPositionCodeResult = createSelector(selectPositionCodeState, state => state.positionCodeResult);
export const selectPositionCodes = createSelector(selectPositionCodeState, state => state.positionCodes);
export const selectPositionCode = createSelector(selectPositionCodeState, state => state.positionCode);
