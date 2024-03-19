import {createSelector} from '@ngrx/store';
import {selectSystemModuleState} from '@app/system/system.state';

export const selectConfigurationState = createSelector(selectSystemModuleState, state => state.configurationState);
export const selectConfigurationResult = createSelector(selectConfigurationState, state => state.configurationResult);
export const selectConfigurations = createSelector(selectConfigurationState, state => state.configurations);
export const selectConfiguration = createSelector(selectConfigurationState, state => state.configuration);
