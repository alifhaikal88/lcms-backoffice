import {MetaObject} from '@app/shared/models/meta-object.model';

export interface EosCode extends MetaObject {
    code: string;
    description: string;
    pensioned: boolean;
    employeeContribution: boolean;
    employerContribution: boolean;
    dndBenefit: boolean;

}

export interface EosCodeResult {
    data: EosCode[];
    totalSize: number;
    page: number;
}

export const initEosCode: EosCode = {
    pensioned: false,
    dndBenefit: false, employeeContribution: false, employerContribution: false,
    id: null,
    code: "",
    description: ""
};

export const initEosCodes: EosCode[] = [];

export const initEosCodeResult: EosCodeResult = {
    data: [], totalSize: 0, page: 0
};
