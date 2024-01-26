import {ContributionCode} from "@app/shared/models/contribution-code.model";

export interface ContributorJournalEntry {
    id: number;
    debit: number;
    credit: number;
    contributionCode: ContributionCode | null;
}

export interface ContributorJournalEntryResult {
    data: ContributorJournalEntry[];
    totalSize: number;
    page: number;
}

export const initContributorJournalEntry: ContributorJournalEntry = {
    id: 0,
    debit: 0,
    credit: 0,
    contributionCode: null,
};

export const initContributorJournalEntries: ContributorJournalEntry[] = [];

export const initContributorJournalEntryResult: ContributorJournalEntryResult = {
    data: [], totalSize: 0, page: 0
};
