import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccountRolloverCategory} from "@app/shared/models/contributor-account-rollover-category.enum";

export interface ContributorAccountRollover extends FlowObject {
    contributor: Contributor;
    source: ContributorAccount;
    target: ContributorAccount;
    rolloverCategory: ContributorAccountRolloverCategory;
}

export interface ContributorAccountRolloverResult {
    totalSize: number;
    data: ContributorAccountRollover[];
}

export interface ContributorAccountRolloverRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ContributorAccountRolloverSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ContributorAccountRolloverSearchSummaryResult {
    totalSize: number;
    data: ContributorAccountRolloverSearchSummary[];
}

export interface ContributorAccountRolloverRecordSummaryResult {
    totalSize: number;
    data: ContributorAccountRolloverRecordSummary[];
}

export interface ContributorAccountRolloverTaskSummary extends Task {
    document: ContributorAccountRollover;
    referenceNo: string;
    description: string;
    month: BusinessMonth;
    year: BusinessYear;
}

export interface ContributorAccountRolloverTaskSummaryResult {
    totalSize: number;
    data: ContributorAccountRolloverTaskSummary[];
}

export const initContributorAccountRolloverResult: ContributorAccountRolloverResult = {
    data: [], totalSize: 0
};

export const initContributorAccountRolloverTaskResult: ContributorAccountRolloverTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorAccountRolloverRecordResult: ContributorAccountRolloverRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initContributorAccountRollover: ContributorAccountRollover = {
    rolloverCategory: undefined,
    contributor: undefined, source: undefined, target: undefined,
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

export const initContributorAccountRollovers: ContributorAccountRollover[] = [];

export const initContributorAccountRolloverTaskSummary: ContributorAccountRolloverTaskSummary = {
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
    document: initContributorAccountRollover,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    month:undefined,
    year:undefined
};
