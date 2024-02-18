import {MetaObject} from "@app/shared/models/meta-object.model";
import {Staff} from "@app/shared/models/staff.model";
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";

export interface ContributionChannelProcessor extends MetaObject {
    uuid: string;
    batchNo: string;
    month:number,
    year:number,
    filename: string;
    totalRejectedRecord: number;
    totalRejectedAmount: number;
    totalQuarantinedRecord: number;
    totalQuarantinedAmount: number;
    totalRecord: number;
    totalAmount: number;
    channel: ContributionChannel;
    resolvedPercentage: number;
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
    month: 0, year: 0,
    uuid: "",
    batchNo: null,
    filename: null,
    totalAmount: 0.00,
    totalRecord: 0,
    totalRejectedRecord: 0,
    totalRejectedAmount: 0.00,
    totalQuarantinedRecord: 0,
    totalQuarantinedAmount: 0.00,
    channel: null,
    resolvedPercentage: 0
};
