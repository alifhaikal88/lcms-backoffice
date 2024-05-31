import {MetaObject} from '@app/shared/models/meta-object.model';

export interface PositionCode extends MetaObject {
    code: string;
    description: string;
    level:number;
}

export interface PositionCodeResult {
    data: PositionCode[];
    totalSize: number;
    page: number;
}

export const initPositionCode: PositionCode = {
    level: 0,
    id: null,
    code: "",
    description: ""
};

export const initPositionCodes: PositionCode[] = [];

export const initPositionCodeResult: PositionCodeResult = {
    data: [], totalSize: 0, page: 0
};
