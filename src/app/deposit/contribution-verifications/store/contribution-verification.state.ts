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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributionVerificationState {
    contributionVerificationTaskCount: TaskCount;
    contributionVerificationTaskResult: ContributionVerificationTaskSummaryResult;
    contributionVerificationTask: ContributionVerificationTaskSummary;
    contributionVerificationRecordResult: ContributionVerificationRecordSummaryResult;
    contributionVerificationResult: ContributionVerificationResult;
    contributionVerification: ContributionVerification;
    contributionVerificationTransactions: ContributionVerificationTransaction[];
}

export const initState: ContributionVerificationState = {
    contributionVerificationTaskCount: initTaskCount,
    contributionVerificationTaskResult: initContributionVerificationTaskResult,
    contributionVerificationTask: initContributionVerificationTaskSummary,
    contributionVerificationRecordResult: initContributionVerificationRecordResult,
    contributionVerificationResult: initContributionVerificationResult,
    contributionVerification: initContributionVerification,
    contributionVerificationTransactions: initContributionVerificationTransactions,
};
