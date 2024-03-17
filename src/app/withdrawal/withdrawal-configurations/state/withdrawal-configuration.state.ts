import {
    WithdrawalConfiguration,
    WithdrawalConfigurationResult,
    initWithdrawalConfiguration,
    initWithdrawalConfigurationResult,
    initWithdrawalConfigurations
} from '@app/shared/models/withdrawal-configuration.model';

export interface WithdrawalConfigurationState {
    withdrawalConfigurationResult: WithdrawalConfigurationResult;
    withdrawalConfigurations: WithdrawalConfiguration[];
    withdrawalConfiguration: WithdrawalConfiguration;
}


export const initState: WithdrawalConfigurationState = {
    withdrawalConfiguration: initWithdrawalConfiguration,
    withdrawalConfigurations: initWithdrawalConfigurations,
    withdrawalConfigurationResult: initWithdrawalConfigurationResult,
};
