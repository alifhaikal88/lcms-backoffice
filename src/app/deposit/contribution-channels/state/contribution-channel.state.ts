import {
    initContributionChannelResult,
    initContributionChannel,
    ContributionChannel,
    ContributionChannelResult
} from '@app/shared/models/contribution-channel.model';

export interface ContributionChannelState {
    contributionChannelResult: ContributionChannelResult;
    contributionChannel: ContributionChannel;
}

export const initState: ContributionChannelState = {
    contributionChannelResult: initContributionChannelResult,
    contributionChannel: initContributionChannel,
};
