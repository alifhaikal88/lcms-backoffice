import {
    ContributionCode,
    ContributionCodeResult,
    initContributionCode,
    initContributionCodeResult,
    initContributionCodes
} from '@app/shared/models/contribution-code.model';

export interface ContributionCodeState {
    contributionCodeResult: ContributionCodeResult;
    contributionCodes: ContributionCode[];
    contributionCode: ContributionCode;
    contributionCodeChoices: ContributionCode[];
}

export const initState: ContributionCodeState = {
    contributionCode: initContributionCode,
    contributionCodes: initContributionCodes,
    contributionCodeResult: initContributionCodeResult,
    contributionCodeChoices: initContributionCodes,
};
