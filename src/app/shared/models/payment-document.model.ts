import {MetaObject} from '@app/shared/models/meta-object.model';

export interface PaymentDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface PaymentDocumentResult {
    data: PaymentDocument[];
    totalSize: number;
    page: number;
}

export const initPaymentDocument: PaymentDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initPaymentDocuments: PaymentDocument[] = [];

export const initPaymentDocumentResult: PaymentDocumentResult = {
    data: [], totalSize: 0, page: 0
};
