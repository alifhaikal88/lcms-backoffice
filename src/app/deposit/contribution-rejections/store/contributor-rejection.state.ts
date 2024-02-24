import {
    ContributionRejection,
    ContributionRejectionRecordSummaryResult,
    ContributionRejectionResult,
    ContributionRejectionTaskSummary,
    ContributionRejectionTaskSummaryResult,
    initContributionRejection,
    initContributionRejectionRecordResult,
    initContributionRejectionResult,
    initContributionRejectionTaskResult,
    initContributionRejectionTaskSummary
} from '@app/shared/models/contribution-rejection.model';
import {
    ContributionRejectionTransaction,
    initContributionRejectionTransactions
} from "@app/shared/models/contribution-rejection-transaction.model";

export interface ContributionRejectionState {
    contributionRejectionTaskResult: ContributionRejectionTaskSummaryResult;
    contributionRejectionTask: ContributionRejectionTaskSummary;
    contributionRejectionRecordResult: ContributionRejectionRecordSummaryResult;
    contributionRejectionResult: ContributionRejectionResult;
    contributionRejection: ContributionRejection;
    contributionRejectionAssignedTaskCount: number;
    contributionRejectionPooledTaskCount: number;
    contributionRejectionTransactions: ContributionRejectionTransaction[];
}

export const initState: ContributionRejectionState = {
    contributionRejectionTaskResult: initContributionRejectionTaskResult,
    contributionRejectionTask: initContributionRejectionTaskSummary,
    contributionRejectionRecordResult: initContributionRejectionRecordResult,
    contributionRejectionResult: initContributionRejectionResult,
    contributionRejection: initContributionRejection,
    contributionRejectionAssignedTaskCount: 0,
    contributionRejectionPooledTaskCount: 0,
    contributionRejectionTransactions: initContributionRejectionTransactions,
};
