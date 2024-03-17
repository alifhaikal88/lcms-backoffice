import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedWithdrawalConfigurationsSuccessAction,
    findWithdrawalConfigurationByKeySuccessAction,
    findWithdrawalConfigurationsSuccessAction
} from "@app/withdrawal/withdrawal-configurations/state/withdrawal-configuration.action";
import {
    initState,
    WithdrawalConfigurationState
} from "@app/withdrawal/withdrawal-configurations/state/withdrawal-configuration.state";


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalConfigurationsSuccessAction, (state, result) => {
        return {...state, withdrawalConfigurationResult: result};
    }),
    on(findWithdrawalConfigurationByKeySuccessAction, (state, configuration) => {
        return {...state, withdrawalConfiguration: configuration};
    }),
);

export function withdrawalConfigurationReducer(state: WithdrawalConfigurationState | undefined, action: Action) {
    return reducer(state, action);
}
