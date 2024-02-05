import {
    ContributionCode,
    ContributionCodeResult,
    initContributionCodeResult,
    initContributionCodes,
    initContributionCode
} from '@app/shared/models/contribution-code.model';

export interface ContributionCodeState {
    contributionCodeResult: ContributionCodeResult;
    contributionCodes: ContributionCode[];
    contributionCode: ContributionCode;
}

export const initState: ContributionCodeState = {
    contributionCode: initContributionCode,
    contributionCodes: initContributionCodes,
    contributionCodeResult: initContributionCodeResult,
};
