import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {ModuleState} from "@app/system/modules/state/module.state";
import {moduleReducer} from "@app/system/modules/state/module.reducer";

export const FEATURE_NAME = 'system';
export const selectSystemModuleState = createFeatureSelector<SystemModuleState>(
    FEATURE_NAME
);

export interface SystemModuleState {
    moduleState: ModuleState;
}

export const reducers: ActionReducerMap<SystemModuleState> = {
    moduleState: moduleReducer,
};

export interface State extends AppState {
    system: SystemModuleState;
}
