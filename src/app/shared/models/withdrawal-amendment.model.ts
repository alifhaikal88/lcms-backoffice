import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface WithdrawalAmendment extends FlowObject {
    requestedDate:Date;
    withdrawal: Withdrawal;
    remarks: string;
}

export interface WithdrawalAmendmentResult {
    totalSize: number;
    data: WithdrawalAmendment[];
}

export interface WithdrawalAmendmentRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface WithdrawalAmendmentSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface WithdrawalAmendmentSearchSummaryResult {
    totalSize: number;
    data: WithdrawalAmendmentSearchSummary[];
}

export interface WithdrawalAmendmentRecordSummaryResult {
    totalSize: number;
    data: WithdrawalAmendmentRecordSummary[];
}

export interface WithdrawalAmendmentTaskSummary extends Task {
    document: WithdrawalAmendment;
    referenceNo: string;
    description: string;
    remarks: string;
    withdrawal: Withdrawal;
}

export interface WithdrawalAmendmentTaskSummaryResult {
    totalSize: number;
    data: WithdrawalAmendmentTaskSummary[];
}

export const initWithdrawalAmendmentResult: WithdrawalAmendmentResult = {
    data: [], totalSize: 0
};

export const initWithdrawalAmendmentTaskResult: WithdrawalAmendmentTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawalAmendmentRecordResult: WithdrawalAmendmentRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawalAmendment: WithdrawalAmendment = {
    requestedDate: undefined,
    remarks: "", withdrawal: undefined,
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

export const initWithdrawalAmendments: WithdrawalAmendment[] = [];

export const initWithdrawalAmendmentTaskSummary: WithdrawalAmendmentTaskSummary = {
    remarks: "", withdrawal: undefined,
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
    document: initWithdrawalAmendment,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended
};
