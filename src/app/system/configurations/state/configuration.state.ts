import {
    initConfigurationResult,
    initConfigurations,
    initConfiguration,
    Configuration,
    ConfigurationResult
} from '@app/shared/models/configuration.model';

export interface ConfigurationState {
    configurationResult: ConfigurationResult;
    configurations: Configuration[];
    configuration: Configuration;
}


export const initState: ConfigurationState = {
    configuration: initConfiguration,
    configurations: initConfigurations,
    configurationResult: initConfigurationResult,
};
