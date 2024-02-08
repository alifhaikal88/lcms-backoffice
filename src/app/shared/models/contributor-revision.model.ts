import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributorRevisionCategory} from "@app/shared/models/contributor-revision-category.enum";
import {Contributor} from "@app/shared/models/contributor.model";

export interface ContributorRevision extends FlowObject {
    month: number;
    year: number;
    contributor: Contributor | null;
    revisionCategory: ContributorRevisionCategory;
}

export interface ContributorRevisionResult {
    totalSize: number;
    data: ContributorRevision[];
}

export interface ContributorRevisionRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorRevisionSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorRevisionSearchSummaryResult {
    totalSize: number;
    data: ContributorRevisionSearchSummary[];
}

export interface ContributorRevisionRecordSummaryResult {
    totalSize: number;
    data: ContributorRevisionRecordSummary[];
}

export interface ContributorRevisionTaskSummary extends Task {
    document: ContributorRevision;
    description: string;
    month: number;
    year: number;
}

export interface ContributorRevisionTaskSummaryResult {
    totalSize: number;
    data: ContributorRevisionTaskSummary[];
}

export const initContributorRevisionResult: ContributorRevisionResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionTaskResult: ContributorRevisionTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorRevisionRecordResult: ContributorRevisionRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorRevision: ContributorRevision = {
    cancelComment: "",
    contributor: undefined,
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    revisionCategory: ContributorRevisionCategory.VOLUNTARY,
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

export const initContributorRevisions: ContributorRevision[] = [];

export const initContributorRevisionTaskSummary: ContributorRevisionTaskSummary = {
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
    document: initContributorRevision,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month: 0,
    year: 0
};
