import {MetaObject} from '@app/shared/models/meta-object.model';

export interface EducationWithdrawalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface EducationWithdrawalDocumentResult {
    data: EducationWithdrawalDocument[];
    totalSize: number;
    page: number;
}

export const initEducationWithdrawalDocument: EducationWithdrawalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initEducationWithdrawalDocuments: EducationWithdrawalDocument[] = [];

export const initEducationWithdrawalDocumentResult: EducationWithdrawalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
