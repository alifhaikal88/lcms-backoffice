import {MetaObject} from '@app/shared/models/meta-object.model';

export interface UnitCode extends MetaObject {
    code: string;
    description: string;
}

export interface UnitCodeResult {
    data: UnitCode[];
    totalSize: number;
    page: number;
}

export const initUnitCode: UnitCode = {
    id: null,
    code: "",
    description: "",
};

export const initUnitCodes: UnitCode[] = [];

export const initUnitCodeResult: UnitCodeResult = {
    data: [], totalSize: 0, page: 0
};
