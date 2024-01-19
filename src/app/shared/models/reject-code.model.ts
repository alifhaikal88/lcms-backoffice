import {MetaObject} from '@app/shared/models/meta-object.model';

export interface RejectCode extends MetaObject {
    code: string;
    description: string;
}

export interface RejectCodeResult {
    data: RejectCode[];
    totalSize: number;
    page: number;
}

export const initRejectCodeState: RejectCode = {
    id: null,
    code: "",
    description: "",
};

export const initRejectCodesState: RejectCode[] = [];

export const initRejectCodeResultState: RejectCodeResult = {
    data: [], totalSize: 0, page: 0
};
