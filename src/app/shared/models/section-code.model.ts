import {MetaObject} from '@app/shared/models/meta-object.model';

export interface SectionCode extends MetaObject {
    code: string;
    description: string;
}

export interface SectionCodeResult {
    data: SectionCode[];
    totalSize: number;
    page: number;
}

export const initSectionCode: SectionCode = {
    id: null,
    code: "",
    description: "",
};

export const initSectionCodes: SectionCode[] = [];

export const initSectionCodeResult: SectionCodeResult = {
    data: [], totalSize: 0, page: 0
};
