import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowdata} from "@app/shared/models/flowdata.model";
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {ContributionChannelProcessorStatus} from "@app/shared/models/contribution-channel-processor-status.model";

export interface ContributionChannelProcessor extends FlowObject {
    batchNo: string;
    month: number,
    year: number,
    totalReceivedAmount: number;
    totalRejectedRecord: number;
    totalRejectedAmount: number;
    totalAcceptedRecord: number;
    totalAcceptedAmount: number;
    totalNotionalRecord: number;
    totalNotionalAmount: number;
    totalRecord: number;
    totalAmount: number;
    channel: ContributionChannel;
    processorStatus: ContributionChannelProcessorStatus;
}

export interface ContributionChannelProcessorResult {
    totalSize: number;
    data: ContributionChannelProcessor[];
}

export interface ContributionChannelProcessorRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributionChannelProcessorSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributionChannelProcessorSearchSummaryResult {
    totalSize: number;
    data: ContributionChannelProcessorSearchSummary[];
}

export interface ContributionChannelProcessorRecordSummaryResult {
    totalSize: number;
    data: ContributionChannelProcessorRecordSummary[];
}

export interface ContributionChannelProcessorTaskSummary extends Task {
    document: ContributionChannelProcessor;
    referenceNo: string;
    description: string;
    month: number;
    year: number;
    channel: ContributionChannel;
}

export interface ContributionChannelProcessorTaskSummaryResult {
    totalSize: number;
    data: ContributionChannelProcessorTaskSummary[];
}

export const initContributionChannelProcessorResult: ContributionChannelProcessorResult = {
    data: [], totalSize: 0
};

export const initContributionChannelProcessorTaskResult: ContributionChannelProcessorTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionChannelProcessorRecordResult: ContributionChannelProcessorRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionChannelProcessor: ContributionChannelProcessor = {
    totalNotionalAmount: 0, totalNotionalRecord: 0,
    batchNo: "",
    channel: undefined,
    processorStatus: undefined,
    totalReceivedAmount: 0,
    totalAcceptedAmount: 0,
    totalAcceptedRecord: 0,
    totalRejectedAmount: 0,
    totalRejectedRecord: 0,
    uuid: "",
    totalAmount: 0, totalRecord: 0,
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowdata: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    month: 0,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: "",
    year: 0
};

export const initContributionChannelProcessors: ContributionChannelProcessor[] = [];

export const initContributionChannelProcessorTaskSummary: ContributionChannelProcessorTaskSummary = {
    channel: undefined,
    uuid: "",
    cancelComment: "",
    candidate: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    removeComment: "",
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    document: initContributionChannelProcessor,
    flowdata: initFlowdata,
    flowState: FlowState.DRAFTED,
    // extended
    month: 0,
    year: 0
};
