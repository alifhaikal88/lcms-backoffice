import {
    ContributionChannelProcessor,
    ContributionChannelProcessorResult,
    initContributionChannelProcessor,
    initContributionChannelProcessorResult,
    initContributionChannelProcessors
} from "@app/shared/models/contribution-channel-processor.model";
import {
    ContributionChannelProcessorStatus,
    initContributionChannelProcessorStatus
} from "@app/shared/models/contribution-channel-processor-status.model";
import {ContributionChannelProcessorResponse} from "@app/shared/models/contribution-channel-processor-response.model";
import {
    ContributionChannelProcessorLog,
    initContributionChannelProcessorLogs
} from "@app/shared/models/contribution-channel-processor-log.model";

export interface ContributionChannelProcessorState {
    contributionChannelProcessorResponse: ContributionChannelProcessorStatus & ContributionChannelProcessorResponse;
    recentContributionChannelProcessors: ContributionChannelProcessor[];
    todayContributionChannelProcessors: ContributionChannelProcessor[];
    contributionChannelProcessorResult: ContributionChannelProcessorResult;
    contributionChannelProcessor: ContributionChannelProcessor;
    contributionChannelProcessorLogs: ContributionChannelProcessorLog[];
    // contributionChannelProcessorContributions: Contribution[];
}

export const initState: ContributionChannelProcessorState = {
    contributionChannelProcessorResponse: initContributionChannelProcessorStatus,
    recentContributionChannelProcessors: initContributionChannelProcessors,
    todayContributionChannelProcessors: initContributionChannelProcessors,
    contributionChannelProcessorResult: initContributionChannelProcessorResult,
    contributionChannelProcessor: initContributionChannelProcessor,
    contributionChannelProcessorLogs: initContributionChannelProcessorLogs,
    // contributionChannelProcessorContributions: contributionsByContributionUploadReducer,
}
