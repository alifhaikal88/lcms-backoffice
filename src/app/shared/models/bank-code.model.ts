import {MetaObject} from '@app/shared/models/meta-object.model';

export interface BankCode extends MetaObject {
    code: string;
    description: string;
}

export interface BankCodeResult {
    data: BankCode[];
    totalSize: number;
    page: number;
}

export const initBankCode: BankCode = {
    id: null,
    code: "",
    description: "",
};

export const initBankCodes: BankCode[] = [];

export const initBankCodeResult: BankCodeResult = {
    data: [], totalSize: 0, page: 0
};
