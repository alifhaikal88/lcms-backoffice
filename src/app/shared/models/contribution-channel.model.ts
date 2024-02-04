import {MetaObject} from '@app/shared/models/meta-object.model';
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export interface ContributionChannel extends MetaObject {
    code: string;
    description: string;
    channelCategory: ContributionChannelCategory;
}

export interface ContributionChannelResult {
    data: ContributionChannel[];
    totalSize: number;
    page: number;
}

export const initContributionChannel: ContributionChannel = {
    id: null,
    code: "",
    description: "",
    channelCategory: ContributionChannelCategory.MINDEF,
};

export const initContributionChannels: ContributionChannel[] = [];

export const initContributionChannelResult: ContributionChannelResult = {
    data: [], totalSize: 0, page: 0
};
