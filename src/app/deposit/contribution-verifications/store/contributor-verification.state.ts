import {
    initContributionVerification,
    initContributionVerificationRecordResult, initContributionVerificationResult,
    initContributionVerificationTaskResult, initContributionVerificationTaskSummary,
    ContributionVerification,
    ContributionVerificationRecordSummaryResult,
    ContributionVerificationResult,
    ContributionVerificationTaskSummary,
    ContributionVerificationTaskSummaryResult
} from '@app/shared/models/contribution-verification.model';
import {
    ContributionVerificationTransaction,initContributionVerificationTransactions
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
