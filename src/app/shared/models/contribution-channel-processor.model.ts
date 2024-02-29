import {MetaObject} from "@app/shared/models/meta-object.model";
import {Staff} from "@app/shared/models/staff.model";
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {ContributionChannelProcessorStatus} from "@app/shared/models/contribution-channel-processor-status.model";

export interface ContributionChannelProcessor extends MetaObject {
    uuid: string;
    batchNo: string;
    month: number,
    year: number,
    filename: string;
    totalRejectedRecord: number;
    totalRejectedAmount: number;
    totalAcceptedRecord: number;
    totalAcceptedAmount: number;
    totalRecord: number;
    totalAmount: number;
    receivedAmount: number;
    channel: ContributionChannel;
    validatedPercentage: number;
    resolvedPercentage: number;
    processorStatus: ContributionChannelProcessorStatus;
}

export interface ContributionChannelProcessorResult {
    data: ContributionChannelProcessor[],
    totalSize: number
}

export const initContributionChannelProcessorResult: ContributionChannelProcessorResult = {
    data: [], totalSize: 0
};
export const initContributionChannelProcessors: ContributionChannelProcessor[] = [];

export const initContributionChannelProcessor: ContributionChannelProcessor = {
    receivedAmount: 0,
    processorStatus: undefined,
    validatedPercentage: 0,
    month: 0, year: 0,
    uuid: "",
    batchNo: null,
    filename: null,
    totalAmount: 0.00,
    totalRecord: 0,
    totalRejectedRecord: 0,
    totalRejectedAmount: 0.00,
    totalAcceptedRecord: 0,
    totalAcceptedAmount: 0.00,
    channel: null,
    resolvedPercentage: 0
};
