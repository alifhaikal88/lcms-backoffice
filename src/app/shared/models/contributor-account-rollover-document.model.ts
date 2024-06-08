import {MetaObject} from '@app/shared/models/meta-object.model';

export interface ContributorAccountRolloverDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface ContributorAccountRolloverDocumentResult {
    data: ContributorAccountRolloverDocument[];
    totalSize: number;
    page: number;
}

export const initContributorAccountRolloverDocument: ContributorAccountRolloverDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initContributorAccountRolloverDocuments: ContributorAccountRolloverDocument[] = [];

export const initContributorAccountRolloverDocumentResult: ContributorAccountRolloverDocumentResult = {
    data: [], totalSize: 0, page: 0
};
