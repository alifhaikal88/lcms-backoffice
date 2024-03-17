import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {WithdrawalConfigurationType} from "@app/shared/models/withdrawal-configuration-type.enum";

export interface WithdrawalConfiguration extends MetaObject {
    key: string;
    value: string;
    configurationType: WithdrawalConfigurationType;
    value_in_decimal: number;
    value_in_string: string;
}

export interface WithdrawalConfigurationResult {
    data: WithdrawalConfiguration[];
    totalSize: number;
    page: number;
}

export const initWithdrawalConfiguration: WithdrawalConfiguration = {
    configurationType: undefined,
    createdDate: undefined,
    id: undefined,
    key: "",
    label: "",
    value: "",
    metaState: undefined,
    modifiedDate: undefined,
    value_in_decimal: 0,
    value_in_string: ""
};

export const initWithdrawalConfigurations: WithdrawalConfiguration[] = [];

export const initWithdrawalConfigurationResult: WithdrawalConfigurationResult = {
    data: [], totalSize: 0, page: 0
};

