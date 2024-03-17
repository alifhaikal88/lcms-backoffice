import {
    ContributorAccount,
    ContributorAccountResult,
    initContributorAccount,
    initContributorAccountResult,
    initContributorAccounts
} from '@app/shared/models/contributor-account.model';
import {
    Contributor,
    ContributorResult,
    initContributor,
    initContributorResult
} from "@app/shared/models/contributor.model";

export interface RegistryState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorAccountResult: ContributorAccountResult;
    contributorAccounts: ContributorAccount[];
    contributorAccount: ContributorAccount;
}

export const initState: RegistryState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
};
