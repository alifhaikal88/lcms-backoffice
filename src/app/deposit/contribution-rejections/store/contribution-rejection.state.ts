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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface ContributionRejectionState {
    contributionRejectionTaskCount: TaskCount;
    contributionRejectionTaskResult: ContributionRejectionTaskSummaryResult;
    contributionRejectionTask: ContributionRejectionTaskSummary;
    contributionRejectionRecordResult: ContributionRejectionRecordSummaryResult;
    contributionRejectionResult: ContributionRejectionResult;
    contributionRejection: ContributionRejection;
    contributionRejectionItems: ContributionRejectionItem[];
    contributionRejectionTransactions: ContributionRejectionTransaction[];
}

export const initState: ContributionRejectionState = {
    contributionRejectionTaskCount: initTaskCount,
    contributionRejectionTaskResult: initContributionRejectionTaskResult,
    contributionRejectionTask: initContributionRejectionTaskSummary,
    contributionRejectionRecordResult: initContributionRejectionRecordResult,
    contributionRejectionResult: initContributionRejectionResult,
    contributionRejection: initContributionRejection,
    contributionRejectionItems: initContributionRejectionItems,
    contributionRejectionTransactions: initContributionRejectionTransactions,
};
