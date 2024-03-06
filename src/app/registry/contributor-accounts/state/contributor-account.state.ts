import {
    ContributorAccount,
    ContributorAccountResult,
    initContributorAccount,
    initContributorAccountResult,
    initContributorAccounts
} from '@app/shared/models/contributor-account.model';
import {
    ContributorAccountEntry,
    initContributorAccountEntries
} from "@app/shared/models/contributor-account-entry.model";

export interface ContributorAccountState {
    contributorAccountResult: ContributorAccountResult;
    contributorAccounts: ContributorAccount[];
    contributorAccountChoices: ContributorAccount[];
    contributorAccount: ContributorAccount;
    currentContributorAccountEntries: ContributorAccountEntry[];
    yearlyContributorAccountEntries: ContributorAccountEntry[];
}

export const initState: ContributorAccountState = {
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountChoices: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
    currentContributorAccountEntries: initContributorAccountEntries,
    yearlyContributorAccountEntries: initContributorAccountEntries,
};
