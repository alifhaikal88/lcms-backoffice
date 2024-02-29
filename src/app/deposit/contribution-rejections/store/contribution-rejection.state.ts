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
import {
    ContributionRejectionItem,
    initContributionRejectionItems
} from "@app/shared/models/contribution-rejection-item.model";

export interface ContributionRejectionState {
    contributionRejectionTaskResult: ContributionRejectionTaskSummaryResult;
    contributionRejectionTask: ContributionRejectionTaskSummary;
    contributionRejectionRecordResult: ContributionRejectionRecordSummaryResult;
    contributionRejectionResult: ContributionRejectionResult;
    contributionRejection: ContributionRejection;
    contributionRejectionAssignedTaskCount: number;
    contributionRejectionPooledTaskCount: number;
    contributionRejectionItems: ContributionRejectionItem[];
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
    contributionRejectionItems: initContributionRejectionItems,
    contributionRejectionTransactions: initContributionRejectionTransactions,
};
