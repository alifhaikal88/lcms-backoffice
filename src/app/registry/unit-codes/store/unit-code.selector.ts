import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectUnitCodeState = createSelector(selectRegistryModuleState, state => state.unitCodeState);
export const selectUnitCodeResult = createSelector(selectUnitCodeState, state => state.unitCodeResult);
export const selectUnitCodes = createSelector(selectUnitCodeState, state => state.unitCodes);
export const selectUnitCode = createSelector(selectUnitCodeState, state => state.unitCode);
