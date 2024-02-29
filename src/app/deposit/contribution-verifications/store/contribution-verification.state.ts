import {
    ContributionVerification,
    ContributionVerificationRecordSummaryResult,
    ContributionVerificationResult,
    ContributionVerificationTaskSummary,
    ContributionVerificationTaskSummaryResult,
    initContributionVerification,
    initContributionVerificationRecordResult,
    initContributionVerificationResult,
    initContributionVerificationTaskResult,
    initContributionVerificationTaskSummary
} from '@app/shared/models/contribution-verification.model';
import {
    ContributionVerificationTransaction,
    initContributionVerificationTransactions
} from "@app/shared/models/contribution-verification-transaction.model";

export interface ContributionVerificationState {
    contributionVerificationTaskResult: ContributionVerificationTaskSummaryResult;
    contributionVerificationTask: ContributionVerificationTaskSummary;
    contributionVerificationRecordResult: ContributionVerificationRecordSummaryResult;
    contributionVerificationResult: ContributionVerificationResult;
    contributionVerification: ContributionVerification;
    contributionVerificationAssignedTaskCount: number;
    contributionVerificationPooledTaskCount: number;
    contributionVerificationTransactions: ContributionVerificationTransaction[];
}

export const initState: ContributionVerificationState = {
    contributionVerificationTaskResult: initContributionVerificationTaskResult,
    contributionVerificationTask: initContributionVerificationTaskSummary,
    contributionVerificationRecordResult: initContributionVerificationRecordResult,
    contributionVerificationResult: initContributionVerificationResult,
    contributionVerification: initContributionVerification,
    contributionVerificationAssignedTaskCount: 0,
    contributionVerificationPooledTaskCount: 0,
    contributionVerificationTransactions: initContributionVerificationTransactions,
};
