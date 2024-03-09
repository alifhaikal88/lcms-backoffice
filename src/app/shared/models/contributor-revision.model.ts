import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";

export interface ContributorRevision extends FlowObject {
    militaryId: string;
    revisionType: ContributorRevisionType;
    contributor: Contributor | null;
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
    revisionType:ContributorRevisionType;
    militaryId: string;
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
    militaryId: "", contributor: undefined, revisionType: undefined,
    uuid: "",
    cancelComment: "",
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
    sourceNo: ""
};

export const initContributorRevisions: ContributorRevision[] = [];

export const initContributorRevisionTaskSummary: ContributorRevisionTaskSummary = {
    revisionType: undefined,
    militaryId: "",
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
    document: initContributorRevision,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended
};
