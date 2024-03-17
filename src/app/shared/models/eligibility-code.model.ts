import {MetaObject} from '@app/shared/models/meta-object.model';

export interface EligibilityCode extends MetaObject {
    code: string;
    description: string;
}

export interface EligibilityCodeResult {
    data: EligibilityCode[];
    totalSize: number;
    page: number;
}

export const initEligibilityCode: EligibilityCode = {
    id: null,
    code: "",
    description: "",
};

export const initEligibilityCodes: EligibilityCode[] = [];

export const initEligibilityCodeResult: EligibilityCodeResult = {
    data: [], totalSize: 0, page: 0
};
