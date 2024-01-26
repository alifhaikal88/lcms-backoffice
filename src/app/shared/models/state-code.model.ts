import {MetaObject} from '@app/shared/models/meta-object.model';

export interface StateCode extends MetaObject {
    code: string;
    description: string;
}

export interface StateCodeResult {
    data: StateCode[];
    totalSize: number;
    page: number;
}

export const initStateCode: StateCode = {
    id: null,
    code: "",
    description: "",
};

export const initStateCodes: StateCode[] = [];

export const initStateCodeResult: StateCodeResult = {
    data: [], totalSize: 0, page: 0
};
