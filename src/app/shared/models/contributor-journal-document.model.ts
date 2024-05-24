import {MetaObject} from '@app/shared/models/meta-object.model';

export interface ContributorJournalDocument extends MetaObject {
    size: number;
    name: string;
    path: string;
    mimeType: string;
}

export interface ContributorJournalDocumentResult {
    data: ContributorJournalDocument[];
    totalSize: number;
    page: number;
}

export const initContributorJournalDocument: ContributorJournalDocument = {
    id: 0,
    size: 0,
    name: null,
    path: null,
    mimeType: null,
};

export const initContributorJournalDocuments: ContributorJournalDocument[] = [];

export const initContributorJournalDocumentResult: ContributorJournalDocumentResult = {
    data: [], totalSize: 0, page: 0
};
