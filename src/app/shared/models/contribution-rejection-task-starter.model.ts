import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";


export interface ContributionRejectionTaskStarter {
    month: number;
    year: number;
    description: string;
    channelCategory: ContributionChannelCategory;
}

export const initContributionRejectionTaskStarter: ContributionRejectionTaskStarter = {
    description: "", month: 0, year: 0, channelCategory: undefined
};

