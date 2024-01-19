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

export const initUnitCodeState: UnitCode = {
    id: null,
    code: "",
    description: "",
};

export const initUnitCodesState: UnitCode[] = [];

export const initUnitCodeResultState: UnitCodeResult = {
    data: [], totalSize: 0, page: 0
};
