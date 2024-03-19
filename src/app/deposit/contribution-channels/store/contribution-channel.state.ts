import {
    ContributionChannel,
    ContributionChannelResult,
    initContributionChannel,
    initContributionChannelResult,
    initContributionChannels
} from '@app/shared/models/contribution-channel.model';

export interface ContributionChannelState {
    contributionChannelResult: ContributionChannelResult;
    contributionChannelChoices: ContributionChannel[];
    contributionChannel: ContributionChannel;
}

export const initState: ContributionChannelState = {
    contributionChannelResult: initContributionChannelResult,
    contributionChannelChoices: initContributionChannels,
    contributionChannel: initContributionChannel,
};
