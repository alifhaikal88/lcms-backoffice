import {
    initContributorResult,
    initContributor,
    Contributor,
    ContributorResult, initContributors
} from '@app/shared/models/contributor.model';

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
    contributorChoices: Contributor[];
}

export const initState: ContributorState = {
    contributorResult: initContributorResult,
    contributor: initContributor,
    contributorChoices: initContributors, // lookup
};
