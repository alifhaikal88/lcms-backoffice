import {
    ContributionCode,
    ContributionCodeResult,
    initContributionCodeResult,
    initContributionCodes,
    initContributionCode
} from '@app/shared/models/contribution-code.model';
import {initContributions} from "@app/shared/models/contribution.model";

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
