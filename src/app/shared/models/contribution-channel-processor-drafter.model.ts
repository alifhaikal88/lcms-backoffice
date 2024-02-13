import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export interface ContributionChannelProcessorDrafter {
    month: number;
    year: number;
    description: string;
    channelCategory: ContributionChannelCategory;
}


export const initContributionJournalDrafter: ContributionChannelProcessorDrafter = {
    description: "", month: 0, year: 0, channelCategory: undefined
};

