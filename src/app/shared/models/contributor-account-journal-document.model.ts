import {MetaObject} from '@app/shared/models/meta-object.model';

export interface ContributorAccountJournalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface ContributorAccountJournalDocumentResult {
    data: ContributorAccountJournalDocument[];
    totalSize: number;
    page: number;
}

export const initContributorAccountJournalDocument: ContributorAccountJournalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initContributorAccountJournalDocuments: ContributorAccountJournalDocument[] = [];

export const initContributorAccountJournalDocumentResult: ContributorAccountJournalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
