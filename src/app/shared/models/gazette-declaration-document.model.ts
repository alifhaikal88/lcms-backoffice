import {MetaObject} from '@app/shared/models/meta-object.model';

export interface GazetteDeclarationDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface GazetteDeclarationDocumentResult {
    data: GazetteDeclarationDocument[];
    totalSize: number;
    page: number;
}

export const initGazetteDeclarationDocument: GazetteDeclarationDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initGazetteDeclarationDocuments: GazetteDeclarationDocument[] = [];

export const initGazetteDeclarationDocumentResult: GazetteDeclarationDocumentResult = {
    data: [], totalSize: 0, page: 0
};
