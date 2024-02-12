import {ContributionChannelProcessorStatus} from "@app/shared/models/contribution-channel-processor-status.model";

export interface ContributionChannelProcessorResponse {
    batchNo?: string;
    filename?: string;
    totalRecord?: number;
    totalAmount?: number;
}

export const initContributionChannelProcessorResponse: ContributionChannelProcessorResponse = {
    batchNo: "", filename: "", totalAmount: 0, totalRecord: 0
}

