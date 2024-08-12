import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {ContributionRevisionType} from "@app/shared/models/contribution-revision-type.enum";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributionRevisionAction} from "@app/shared/models/contribution-revision-action.enum";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ContributionRevision extends FlowObject {
    month: number;
    year: number;
    contributionAmount: number;
    contributor: Contributor | null;
    account: ContributorAccount | null;
    revisionType: ContributionRevisionType;
    revisionAction: ContributionRevisionAction;
}

export interface ContributionRevisionResult {
    totalSize: number;
    data: ContributionRevision[];
}

export interface ContributionRevisionRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributionRevisionSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributionRevisionSearchSummaryResult {
    totalSize: number;
    data: ContributionRevisionSearchSummary[];
}

export interface ContributionRevisionRecordSummaryResult {
    totalSize: number;
    data: ContributionRevisionRecordSummary[];
}

export interface ContributionRevisionTaskSummary extends Task {
    document: ContributionRevision;
    description: string;
    militaryNo: string;
    revisionType: ContributionRevisionType;
    revisionAction: ContributionRevisionAction;
}

export interface ContributionRevisionTaskSummaryResult {
    totalSize: number;
    data: ContributionRevisionTaskSummary[];
}

export const initContributionRevisionResult: ContributionRevisionResult = {
    data: [], totalSize: 0
};

export const initContributionRevisionTaskResult: ContributionRevisionTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionRevisionRecordResult: ContributionRevisionRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributionRevision: ContributionRevision = {
    account: undefined,
    uuid: "",
    contributionAmount: 0,
    cancelComment: "",
    contributor: undefined,
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    revisionType: ContributionRevisionType.VOLUNTARY,
    revisionAction: ContributionRevisionAction.START,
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

export const initContributionRevisions: ContributionRevision[] = [];

export const initContributionRevisionTaskSummary: ContributionRevisionTaskSummary = {
    militaryNo: "", revisionAction: undefined, revisionType: undefined,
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
    document: initContributionRevision,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended
};
