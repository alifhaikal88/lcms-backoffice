import {MetaObject} from "@app/shared/models/meta-object.model";

export interface ContributionChannelProcessorSummary extends MetaObject {
    scheme: string;
    extension: string;
    totalEmployeeAmount: number;
    totalEmployerAmount: number;
    totalAmount: number;
}

export interface ContributionChannelProcessorSummaryResult {
    data: ContributionChannelProcessorSummary[];
    totalSize: number;
    page: number;
}

export const initContributionChannelProcessorSummary: ContributionChannelProcessorSummary = {
    totalAmount: 0,
    extension: "", scheme: "", totalEmployeeAmount: 0, totalEmployerAmount: 0

};

export const initContributionChannelProcessorSummaries: ContributionChannelProcessorSummary[] = [];

export const initContributionChannelProcessorSummaryResult: ContributionChannelProcessorSummaryResult = {
    data: [], totalSize: 0, page: 0
};
