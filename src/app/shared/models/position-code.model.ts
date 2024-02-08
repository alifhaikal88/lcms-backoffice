import {MetaObject} from '@app/shared/models/meta-object.model';

export interface PositionCode extends MetaObject {
    code: string;
    description: string;
}

export interface PositionCodeResult {
    data: PositionCode[];
    totalSize: number;
    page: number;
}

export const initPositionCode: PositionCode = {
    id: null,
    code: "",
    description: "",
};

export const initPositionCodes: PositionCode[] = [];

export const initPositionCodeResult: PositionCodeResult = {
    data: [], totalSize: 0, page: 0
};
