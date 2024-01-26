import {MetaObject} from 'src/app/shared/models/meta-object.model';

export interface Configuration extends MetaObject {
    key: string;
    value_in_decimal: number;
    value_in_string: string;
}

export interface ConfigurationResult {
    data: Configuration[];
    totalSize: number;
    page: number;
}

export const initConfigurationState: Configuration = {
    id: null,
    key: "",
    value_in_decimal: "",
    value_in_string: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined

};

export const initConfigurations: Configuration[] = [];

export const initConfigurationResult: ConfigurationResult = {
    data: [], totalSize: 0, page: 0
};

