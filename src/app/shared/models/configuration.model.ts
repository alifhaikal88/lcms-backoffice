import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface Configuration extends MetaObject {
    key: string;
    value: string;
    value_in_decimal: number;
    value_in_string: string;
}

export interface ConfigurationResult {
    data: Configuration[];
    totalSize: number;
    page: number;
}

export const initConfiguration: Configuration = {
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

export const initConfigurations: Configuration[] = [];

export const initConfigurationResult: ConfigurationResult = {
    data: [], totalSize: 0, page: 0
};

