import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorRevisionType} from "@app/shared/models/contributor-revision-type.enum";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {DormantCode} from "@app/shared/models/dormant-code.model";

export interface ContributorRevision extends FlowObject {
    militaryNo: string;
    revisionType: ContributorRevisionType;
    dormantCode: DormantCode;
    dormantVerificationDate: Date;
    dormantDeclarationDate: Date;
    contributor: Contributor | null;
    account: ContributorAccount | null;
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
    revisionType: ContributorRevisionType;
    militaryNo: string;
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
    dormantDeclarationDate: undefined, dormantVerificationDate: undefined,
    account: undefined, dormantCode: undefined,
    militaryNo: "", contributor: undefined, revisionType: undefined,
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
    militaryNo: "",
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
