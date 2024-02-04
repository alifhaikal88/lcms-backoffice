import {MetaObject} from '@app/shared/models/meta-object.model';

export interface UniversityCode extends MetaObject {
    code: string;
    description: string;
}

export interface UniversityCodeResult {
    data: UniversityCode[];
    totalSize: number;
    page: number;
}

export const initUniversityCode: UniversityCode = {
    id: null,
    code: "",
    description: "",
};

export const initUniversityCodes: UniversityCode[] = [];

export const initUniversityCodeResult: UniversityCodeResult = {
    data: [], totalSize: 0, page: 0
};
