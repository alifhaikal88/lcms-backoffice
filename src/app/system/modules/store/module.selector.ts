import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from "@app/system/system.state";

export const selectModuleState = createSelector(selectSystemModuleState, state => state.moduleState);
export const selectModuleResult = createSelector(selectModuleState, state => state.moduleResult);
export const selectModules = createSelector(selectModuleState, state => state.modules);
export const selectModule = createSelector(selectModuleState, state => state.module);
