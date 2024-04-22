import {ContributionChannel} from "@app/shared/models/contribution-channel.model";

export interface ContributionChannelProcessorDrafter {
    month: number;
    year: number;
    description: string;
    channel: ContributionChannel;
}


export const initContributionChannelProcessorTaskStarter: ContributionChannelProcessorDrafter = {
    description: "", month: 0, year: 0, channel: undefined
};

