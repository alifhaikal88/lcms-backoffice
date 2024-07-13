import {MetaObject} from '@app/shared/models/meta-object.model';

export interface PartnerGarnishmentDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface PartnerGarnishmentDocumentResult {
    data: PartnerGarnishmentDocument[];
    totalSize: number;
    page: number;
}

export const initPartnerGarnishmentDocument: PartnerGarnishmentDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initPartnerGarnishmentDocuments: PartnerGarnishmentDocument[] = [];

export const initPartnerGarnishmentDocumentResult: PartnerGarnishmentDocumentResult = {
    data: [], totalSize: 0, page: 0
};
