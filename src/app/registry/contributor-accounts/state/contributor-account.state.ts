import {
    ContributorAccount,
    ContributorAccountResult,
    initContributorAccount,
    initContributorAccountResult,
    initContributorAccounts
} from '@app/shared/models/contributor-account.model';

export interface ContributorAccountState {
    contributorAccountResult: ContributorAccountResult;
    contributorAccounts: ContributorAccount[];
    contributorAccount: ContributorAccount;
}

export const initState: ContributorAccountState = {
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
};
