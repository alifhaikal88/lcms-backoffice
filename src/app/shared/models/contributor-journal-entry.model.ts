import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";

export interface ContributorJournalEntry extends MetaObject{
    employeeAmount: number;
    employerAmount: number;
    contributionCode: ContributionCode | null;
    contributor: Contributor | null;
}

export interface ContributorJournalEntryResult {
    data: ContributorJournalEntry[];
    totalSize: number;
    page: number;
}

export const initContributorJournalEntry: ContributorJournalEntry = {
    id: 0,
    contributionCode: null,
    contributor: undefined,
    employeeAmount: 0,
    employerAmount: 0
};

export const initContributorJournalEntries: ContributorJournalEntry[] = [];

export const initContributorJournalEntryResult: ContributorJournalEntryResult = {
    data: [], totalSize: 0, page: 0
};
