import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export interface ContributionRejection extends FlowObject {
    month:number;
    year:number;
    channelCategory:ContributionChannelCategory;
    totalRecord:number;
    totalAmount:number;
}

export interface ContributionRejectionResult {
    totalSize: number;
    data: ContributionRejection[];
}

export interface ContributionRejectionRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributionRejectionSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributionRejectionSearchSummaryResult {
    totalSize: number;
    data: ContributionRejectionSearchSummary[];
}

export interface ContributionRejectionRecordSummaryResult {
    totalSize: number;
    data: ContributionRejectionRecordSummary[];
}

export interface ContributionRejectionTaskSummary extends Task {
    document: ContributionRejection;
    referenceNo: string;
    description: string;
    month:number;
    year:number;
}

export interface ContributionRejectionTaskSummaryResult {
    totalSize: number;
    data: ContributionRejectionTaskSummary[];
}

export const initContributionRejectionResult: ContributionRejectionResult = {
    data: [], totalSize: 0
};

export const initContributionRejectionTaskResult: ContributionRejectionTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionRejectionRecordResult: ContributionRejectionRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionRejection: ContributionRejection = {
    totalAmount: 0, totalRecord: 0,
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    channelCategory: ContributionChannelCategory.MINDEF,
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

export const initContributionRejections: ContributionRejection[] = [];

export const initContributionRejectionTaskSummary: ContributionRejectionTaskSummary = {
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
    document: initContributionRejection,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month:0,
    year:0
};
