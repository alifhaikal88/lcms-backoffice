import {Action, createReducer, on} from '@ngrx/store';
import {
    findConfigurationByKeySuccessAction,
    findConfigurationsSuccessAction,
    findPagedConfigurationsSuccessAction
} from '@app/system/configurations/store/configuration.action';
import {ConfigurationState, initState} from '@app/system/configurations/store/configuration.state';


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
