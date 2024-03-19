import {
    ContributionChannelProcessor,
    ContributionChannelProcessorRecordSummaryResult,
    ContributionChannelProcessorResult,
    ContributionChannelProcessorTaskSummary,
    ContributionChannelProcessorTaskSummaryResult,
    initContributionChannelProcessor,
    initContributionChannelProcessorRecordResult,
    initContributionChannelProcessorResult,
    initContributionChannelProcessorTaskResult,
    initContributionChannelProcessorTaskSummary
} from '@app/shared/models/contribution-channel-processor.model';
import {
    ContributionChannelProcessorTransaction,
    initContributionChannelProcessorTransactions
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {Contribution, initContributions} from "@app/shared/models/contribution.model";
import {
    ContributionChannelProcessorSummary,
    initContributionChannelProcessorSummaries
} from "@app/shared/models/contribution-channel-processor-summary.model";
import {
    ContributionChannelProcessorLog,
    initContributionChannelProcessorLogs
} from "@app/shared/models/contribution-channel-processor-log.model";

export interface ContributionChannelProcessorState {
    contributionChannelProcessorTaskResult: ContributionChannelProcessorTaskSummaryResult;
    contributionChannelProcessorTask: ContributionChannelProcessorTaskSummary;
    contributionChannelProcessorRecordResult: ContributionChannelProcessorRecordSummaryResult;
    contributionChannelProcessorResult: ContributionChannelProcessorResult;
    contributionChannelProcessor: ContributionChannelProcessor;
    contributionChannelProcessorAssignedTaskCount: number;
    contributionChannelProcessorPooledTaskCount: number;
    rejectedContributions: Contribution[];
    contributionChannelProcessorTransactions: ContributionChannelProcessorTransaction[];
    contributionChannelProcessorSummaries: ContributionChannelProcessorSummary[];
    contributionChannelProcessorLogs: ContributionChannelProcessorLog[];
}

export const initState: ContributionChannelProcessorState = {
    contributionChannelProcessorTaskResult: initContributionChannelProcessorTaskResult,
    contributionChannelProcessorTask: initContributionChannelProcessorTaskSummary,
    contributionChannelProcessorRecordResult: initContributionChannelProcessorRecordResult,
    contributionChannelProcessorResult: initContributionChannelProcessorResult,
    contributionChannelProcessor: initContributionChannelProcessor,
    contributionChannelProcessorAssignedTaskCount: 0,
    contributionChannelProcessorPooledTaskCount: 0,
    rejectedContributions: initContributions,
    contributionChannelProcessorTransactions: initContributionChannelProcessorTransactions,
    contributionChannelProcessorSummaries: initContributionChannelProcessorSummaries,
    contributionChannelProcessorLogs: initContributionChannelProcessorLogs,
};
