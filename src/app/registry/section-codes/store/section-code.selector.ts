import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectSectionCodeState = createSelector(selectRegistryModuleState, state => state.sectionCodeState);
export const selectSectionCodeResult = createSelector(selectSectionCodeState, state => state.sectionCodeResult);
export const selectSectionCodes = createSelector(selectSectionCodeState, state => state.sectionCodes);
export const selectSectionCode = createSelector(selectSectionCodeState, state => state.sectionCode);
