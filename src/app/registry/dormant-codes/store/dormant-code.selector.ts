import {createSelector} from '@ngrx/store';
import {selectRegistryModuleState} from '@app/registry/registry.state';

export const selectDormantCodeState = createSelector(selectRegistryModuleState, state => state.dormantCodeState);
export const selectDormantCodeResult = createSelector(selectDormantCodeState, state => state.dormantCodeResult);
export const selectDormantCodeChoices = createSelector(selectDormantCodeState, state => state.dormantCodeChoices);
export const selectDormantCode = createSelector(selectDormantCodeState, state => state.dormantCode);
