import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from "@app/system/system.state";

export const grantedModuleState = createSelector(selectSystemModuleState, state => state.grantedModuleState);
export const grantedModules = createSelector(grantedModuleState, state => state.grantedModules);
