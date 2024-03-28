import {Action, createReducer, on} from '@ngrx/store';
import {
    findPagedWithdrawalEscalationConfigurationsSuccessAction,
    findWithdrawalEscalationConfigurationByKeySuccessAction
} from "@app/withdrawal/withdrawal-escalation-configurations/store/withdrawal-escalation-configuration.action";
import {
    initState,
    WithdrawalEscalationConfigurationState
} from "@app/withdrawal/withdrawal-escalation-configurations/store/withdrawal-escalation-configuration.state";


const reducer = createReducer(
    initState,
    on(findPagedWithdrawalEscalationConfigurationsSuccessAction, (state, result) => {
        return {...state, withdrawalEscalationConfigurationResult: result};
    }),
    on(findWithdrawalEscalationConfigurationByKeySuccessAction, (state, configuration) => {
        return {...state, withdrawalEscalationConfiguration: configuration};
    }),
);

export function withdrawalEscalationConfigurationReducer(state: WithdrawalEscalationConfigurationState | undefined, action: Action) {
    return reducer(state, action);
}
