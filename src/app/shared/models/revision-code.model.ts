import {MetaObject} from '@app/shared/models/meta-object.model';

export interface RevisionCode extends MetaObject {
    code: string;
    description: string;
}

export interface RevisionCodeResult {
    data: RevisionCode[];
    totalSize: number;
    page: number;
}

export const initRevisionCode: RevisionCode = {
    id: null,
    code: "",
    description: "",
};

export const initRevisionCodes: RevisionCode[] = [];

export const initRevisionCodeResult: RevisionCodeResult = {
    data: [], totalSize: 0, page: 0
};
