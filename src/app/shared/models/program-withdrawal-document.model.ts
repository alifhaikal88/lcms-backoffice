import {MetaObject} from '@app/shared/models/meta-object.model';

export interface ProgramWithdrawalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface ProgramWithdrawalDocumentResult {
    data: ProgramWithdrawalDocument[];
    totalSize: number;
    page: number;
}

export const initProgramWithdrawalDocument: ProgramWithdrawalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initProgramWithdrawalDocuments: ProgramWithdrawalDocument[] = [];

export const initProgramWithdrawalDocumentResult: ProgramWithdrawalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
