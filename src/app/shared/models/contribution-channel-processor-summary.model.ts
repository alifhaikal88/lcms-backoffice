import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributionChannelProcessorSummary extends MetaObject {
    position: string;
    extension: string;
    totalEmployeeAmount: number;
    totalEmployerAmount: number;
}

export interface ContributionChannelProcessorSummaryResult {
    data: ContributionChannelProcessorSummary[];
    totalSize: number;
    page: number;
}

export const initContributionChannelProcessorSummary: ContributionChannelProcessorSummary = {
    extension: "", position: "", totalEmployeeAmount: 0, totalEmployerAmount: 0

};

export const initContributionChannelProcessorSummaries: ContributionChannelProcessorSummary[] = [];

export const initContributionChannelProcessorSummaryResult: ContributionChannelProcessorSummaryResult = {
    data: [], totalSize: 0, page: 0
};
