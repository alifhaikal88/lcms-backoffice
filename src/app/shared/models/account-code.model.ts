import {MetaObject} from '@app/shared/models/meta-object.model';

export interface AccountCode extends MetaObject {
    code: string;
    description: string;
}

export interface AccountCodeResult {
    data: AccountCode[];
    totalSize: number;
    page: number;
}

export const initAccountCode: AccountCode = {
    id: null,
    code: "",
    description: "",
};

export const initAccountCodes: AccountCode[] = [];

export const initAccountCodeResult: AccountCodeResult = {
    data: [], totalSize: 0, page: 0
};
