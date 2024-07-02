import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccountStatus} from "@app/shared/models/contributor-account-status.enum";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ContributorAccountJournalEntry extends MetaObject{
    employeeAmount: number;
    employerAmount: number;
    contributionCode: ContributionCode | null;
    account: ContributorAccount;
    contributor: Contributor | null;
}

export interface ContributorAccountJournalEntryResult {
    data: ContributorAccountJournalEntry[];
    totalSize: number;
    page: number;
}

export const initContributorAccountJournalEntry: ContributorAccountJournalEntry = {
    account: undefined,
    id: 0,
    contributionCode: null,
    contributor: undefined,
    employeeAmount: 0,
    employerAmount: 0
};

export const initContributorAccountJournalEntries: ContributorAccountJournalEntry[] = [];

export const initContributorAccountJournalEntryResult: ContributorAccountJournalEntryResult = {
    data: [], totalSize: 0, page: 0
};
