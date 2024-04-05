import {MetaObject} from '@app/shared/models/meta-object.model';

export interface DormantCode extends MetaObject {
    code: string;
    description: string;
}

export interface DormantCodeResult {
    data: DormantCode[];
    totalSize: number;
    page: number;
}

export const initDormantCode: DormantCode = {
    id: null,
    code: "",
    description: "",
};

export const initDormantCodes: DormantCode[] = [];

export const initDormantCodeResult: DormantCodeResult = {
    data: [], totalSize: 0, page: 0
};
