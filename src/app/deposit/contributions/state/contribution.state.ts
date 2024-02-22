import {
    Contribution,
    ContributionResult,
    initContribution,
    initContributionResult
} from '@app/shared/models/contribution.model';

export interface ContributionState {
    contributionResult: ContributionResult;
    contribution: Contribution;
}

export const initState: ContributionState = {
    contributionResult: initContributionResult,
    contribution: initContribution,
};
