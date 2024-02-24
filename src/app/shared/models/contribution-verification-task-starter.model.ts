import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";


export interface ContributionVerificationTaskStarter {
    month: number;
    year: number;
    description: string;
    channelCategory: ContributionChannelCategory;
}

export const initContributionVerificationTaskStarter: ContributionVerificationTaskStarter = {
    description: "", month: 0, year: 0, channelCategory: undefined
};

