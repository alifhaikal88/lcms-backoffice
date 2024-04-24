import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DischargeCode extends MetaObject {
    code: string;
    description: string;
    reason: string;
}

export interface DischargeCodeResult {
    data: DischargeCode[];
    totalSize: number;
    page: number;
}

export const initDischargeCode: DischargeCode = {
    reason: "",
    id: null,
    code: "",
    description: ""
};

export const initDischargeCodes: DischargeCode[] = [];

export const initDischargeCodeResult: DischargeCodeResult = {
    data: [], totalSize: 0, page: 0
};
