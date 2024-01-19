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

export const initContributorJournalEntryState: ContributorJournalEntry = {
    id: 0,
    debit: 0,
    credit: 0,
    contributionCode: null,
};

export const initContributorJournalEntrysState: ContributorJournalEntry[] = [];

export const initContributorJournalEntryResultState: ContributorJournalEntryResult = {
    data: [], totalSize: 0, page: 0
};
