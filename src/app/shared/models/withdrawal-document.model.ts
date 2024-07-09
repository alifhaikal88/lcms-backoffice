import {MetaObject} from '@app/shared/models/meta-object.model';

export interface WithdrawalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
    imageBase64: any;
}

export interface WithdrawalDocumentResult {
    data: WithdrawalDocument[];
    totalSize: number;
    page: number;
}

export const initWithdrawalDocument: WithdrawalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
    imageBase64: null,
};

export const initWithdrawalDocuments: WithdrawalDocument[] = [];

export const initWithdrawalDocumentResult: WithdrawalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
