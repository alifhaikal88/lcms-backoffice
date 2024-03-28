import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface WithdrawalEscalationConfiguration extends MetaObject {
    taskName: string;
    enabled: boolean;
}

export interface WithdrawalEscalationConfigurationResult {
    data: WithdrawalEscalationConfiguration[];
    totalSize: number;
    page: number;
}

export const initWithdrawalEscalationConfiguration: WithdrawalEscalationConfiguration = {
    enabled: false, taskName: "",
    createdDate: undefined,
    id: undefined,
    metaState: undefined,
    modifiedDate: undefined
};

export const initWithdrawalEscalationConfigurations: WithdrawalEscalationConfiguration[] = [];

export const initWithdrawalEscalationConfigurationResult: WithdrawalEscalationConfigurationResult = {
    data: [], totalSize: 0, page: 0
};

