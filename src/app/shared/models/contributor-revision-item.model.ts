import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";

export interface ContributorRevisionItem extends FlowObject {
    contributor: Contributor | null;
    revisionType: ContributorRevisionType;
}

export interface ContributorRevisionItemResult {
    totalSize: number;
    data: ContributorRevisionItem[];
}

export interface ContributorRevisionItemRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorRevisionItemSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorRevisionItemSearchSummaryResult {
    totalSize: number;
    data: ContributorRevisionItemSearchSummary[];
}

export interface ContributorRevisionItemRecordSummaryResult {
    totalSize: number;
    data: ContributorRevisionItemRecordSummary[];
}

export interface ContributorRevisionItemTaskSummary extends Task {
    document: ContributorRevisionItem;
    description: string;
    month: number;
    year: number;
}

export interface ContributorRevisionItemTaskSummaryResult {
    totalSize: number;
    data: ContributorRevisionItemTaskSummary[];
}

export const initContributorRevisionItemResult: ContributorRevisionItemResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionItemTaskResult: ContributorRevisionItemTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionItemRecordResult: ContributorRevisionItemRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionItem: ContributorRevisionItem = {
    cancelComment: "",
    contributor: undefined,
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    revisionType: undefined,
    sourceNo: ""
};

export const initContributorRevisionItems: ContributorRevisionItem[] = [];

export const initContributorRevisionItemTaskSummary: ContributorRevisionItemTaskSummary = {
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
    document: initContributorRevisionItem,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month: 0,
    year: 0
};
