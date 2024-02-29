import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributionChannelCategory} from "@app/shared/models/contribution-channel-category.enum";

export interface ContributionVerification extends FlowObject {
    month:number;
    year:number;
    channelCategory:ContributionChannelCategory;
    totalRecord:number;
    totalAmount:number;
}

export interface ContributionVerificationResult {
    totalSize: number;
    data: ContributionVerification[];
}

export interface ContributionVerificationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributionVerificationSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributionVerificationSearchSummaryResult {
    totalSize: number;
    data: ContributionVerificationSearchSummary[];
}

export interface ContributionVerificationRecordSummaryResult {
    totalSize: number;
    data: ContributionVerificationRecordSummary[];
}

export interface ContributionVerificationTaskSummary extends Task {
    document: ContributionVerification;
    referenceNo: string;
    description: string;
    month:number;
    year:number;
}

export interface ContributionVerificationTaskSummaryResult {
    totalSize: number;
    data: ContributionVerificationTaskSummary[];
}

export const initContributionVerificationResult: ContributionVerificationResult = {
    data: [], totalSize: 0
};

export const initContributionVerificationTaskResult: ContributionVerificationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionVerificationRecordResult: ContributionVerificationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionVerification: ContributionVerification = {
    uuid: "",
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

export const initContributionVerifications: ContributionVerification[] = [];

export const initContributionVerificationTaskSummary: ContributionVerificationTaskSummary = {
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
    document: initContributionVerification,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month:0,
    year:0
};
