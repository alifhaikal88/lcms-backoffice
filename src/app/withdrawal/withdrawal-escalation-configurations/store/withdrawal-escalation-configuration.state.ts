import {
    initWithdrawalEscalationConfiguration,
    initWithdrawalEscalationConfigurationResult,
    initWithdrawalEscalationConfigurations,
    WithdrawalEscalationConfiguration,
    WithdrawalEscalationConfigurationResult
} from '@app/shared/models/withdrawal-escalation-configuration.model';

export interface WithdrawalEscalationConfigurationState {
    withdrawalEscalationConfigurationResult: WithdrawalEscalationConfigurationResult;
    withdrawalEscalationConfigurations: WithdrawalEscalationConfiguration[];
    withdrawalEscalationConfiguration: WithdrawalEscalationConfiguration;
}


export const initState: WithdrawalEscalationConfigurationState = {
    withdrawalEscalationConfiguration: initWithdrawalEscalationConfiguration,
    withdrawalEscalationConfigurations: initWithdrawalEscalationConfigurations,
    withdrawalEscalationConfigurationResult: initWithdrawalEscalationConfigurationResult,
};
