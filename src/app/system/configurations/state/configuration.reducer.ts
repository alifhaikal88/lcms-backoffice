import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedConfigurationsSuccessAction,
    findConfigurationByKeySuccessAction,
    findConfigurationsSuccessAction
} from '@app/system/configurations/state/configuration.action';
import {initState, ConfigurationState} from '@app/system/configurations/state/configuration.state';


const reducer = createReducer(
    initState,
    on(findPagedConfigurationsSuccessAction, (state, result) => {
        return {...state, configurationResult: result};
    }),
    on(findConfigurationByKeySuccessAction, (state, configuration) => {
        return {...state, configuration};
    }),
    on(findConfigurationsSuccessAction, (state, {configurations}) => {
        return {...state, configurations};
    }),
);

export function configurationReducer(state: ConfigurationState | undefined, action: Action) {
    return reducer(state, action);
}
