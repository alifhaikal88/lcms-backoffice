import {
    initContributorResultState,
    initContributorState,
    Contributor,
    ContributorResult
} from '@app/shared/models/contributor.model';

export interface ContributorState {
    contributorResult: ContributorResult;
    contributor: Contributor;
}


export const initState: ContributorState = {
    contributorResult: initContributorResultState,
    contributor: initContributorState,
};
