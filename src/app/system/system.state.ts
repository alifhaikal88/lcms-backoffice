import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';

import {AppState} from '@app/core/core.state';
import {ModuleState} from "@app/system/modules/store/module.state";
import {moduleReducer} from "@app/system/modules/store/module.reducer";
import {ConfigurationState} from "@app/system/configurations/store/configuration.state";
import {configurationReducer} from "@app/system/configurations/store/configuration.reducer";
import {SequenceGeneratorState} from "@app/system/sequence-generators/store/sequence-generator.state";
import {sequenceGeneratorReducer} from "@app/system/sequence-generators/store/sequence-generator.reducer";
import {GrantedModuleState} from "@app/system/grant-modules/store/granted-module.state";
import {grantedModuleReducer} from "@app/system/grant-modules/store/granted-module.reducer";

export const FEATURE_NAME = 'system';
export const selectSystemModuleState = createFeatureSelector<SystemModuleState>(
    FEATURE_NAME
);

export interface SystemModuleState {
    moduleState: ModuleState;
    configurationState: ConfigurationState;
    sequenceGeneratorState: SequenceGeneratorState;
    grantedModuleState: GrantedModuleState;
}

export const reducers: ActionReducerMap<SystemModuleState> = {
    moduleState: moduleReducer,
    configurationState: configurationReducer,
    sequenceGeneratorState: sequenceGeneratorReducer,
    grantedModuleState: grantedModuleReducer,
};

export interface State extends AppState {
    system: SystemModuleState;
}
