import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectRevisionCodeState = createSelector(selectRegistryModuleState, state => state.revisionCodeState);
export const selectRevisionCodeResult = createSelector(selectRevisionCodeState, state => state.revisionCodeResult);
export const selectRevisionCodeChoices = createSelector(selectRevisionCodeState, state => state.revisionCodeChoices);
export const selectRevisionCode = createSelector(selectRevisionCodeState, state => state.revisionCode);
