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
import {
    ContributorService,
    initContributorService,
    initContributorServices
} from "@app/shared/models/contributor-service.model";

export interface RegistryState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorServices: ContributorService[];
    contributorService: ContributorService;
    contributorAccounts: ContributorAccount[];
    contributorAccount: ContributorAccount;
    contributionRevisionTracker: ContributionRevisionTracker;
    contributionRevisionTrackers: ContributionRevisionTracker[];
}

export const initState: RegistryState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorService: initContributorService,
    contributorServices: initContributorServices,
    contributorAccount: initContributorAccount,
    contributorAccounts: initContributorAccounts,
    contributionRevisionTracker:initContributionRevisionTracker,
    contributionRevisionTrackers:initContributionRevisionTrackers,
};
