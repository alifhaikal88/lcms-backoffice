import {ContributionCode} from "@app/shared/models/contribution-code.model";

export interface ContributorEntry {
    id: number;
    amount: number;
    contributionCode: ContributionCode | null;
}

export interface ContributorEntryResult {
    data: ContributorEntry[];
    totalSize: number;
    page: number;
}

export const initContributorEntryState: ContributorEntry = {
    id: 0,
    amount: 0,
    contributionCode: null,
};

export const initContributorEntrysState: ContributorEntry[] = [];

export const initContributorEntryResultState: ContributorEntryResult = {
    data: [], totalSize: 0, page: 0
};
