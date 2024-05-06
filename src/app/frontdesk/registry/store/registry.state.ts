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
import {
    ContributionRevisionTracker,
    initContributionRevisionTracker,
    initContributionRevisionTrackers
} from "@app/shared/models/contribution-revision-tracker.model";

export interface RegistryState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorAccountResult: ContributorAccountResult;
    contributorAccounts: ContributorAccount[];
    contributorAccount: ContributorAccount;
    contributionRevisionTracker: ContributionRevisionTracker;
    contributionRevisionTrackers: ContributionRevisionTracker[];
}

export const initState: RegistryState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributorAccountResult: initContributorAccountResult,
    contributionRevisionTracker:initContributionRevisionTracker,
    contributionRevisionTrackers:initContributionRevisionTrackers,
};
