import {MetaObject} from '@app/shared/models/meta-object.model';

export interface HajjWithdrawalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface HajjWithdrawalDocumentResult {
    data: HajjWithdrawalDocument[];
    totalSize: number;
    page: number;
}

export const initHajjWithdrawalDocument: HajjWithdrawalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initHajjWithdrawalDocuments: HajjWithdrawalDocument[] = [];

export const initHajjWithdrawalDocumentResult: HajjWithdrawalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
