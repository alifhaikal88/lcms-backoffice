import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface WithdrawalCancellation extends FlowObject {
    requestedDate:Date;
    withdrawal: Withdrawal;
    remarks: string;
}

export interface WithdrawalCancellationResult {
    totalSize: number;
    data: WithdrawalCancellation[];
}

export interface WithdrawalCancellationRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface WithdrawalCancellationSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface WithdrawalCancellationSearchSummaryResult {
    totalSize: number;
    data: WithdrawalCancellationSearchSummary[];
}

export interface WithdrawalCancellationRecordSummaryResult {
    totalSize: number;
    data: WithdrawalCancellationRecordSummary[];
}

export interface WithdrawalCancellationTaskSummary extends Task {
    document: WithdrawalCancellation;
    referenceNo: string;
    description: string;
    remarks: string;
    withdrawal: Withdrawal;
}

export interface WithdrawalCancellationTaskSummaryResult {
    totalSize: number;
    data: WithdrawalCancellationTaskSummary[];
}

export const initWithdrawalCancellationResult: WithdrawalCancellationResult = {
    data: [], totalSize: 0
};

export const initWithdrawalCancellationTaskResult: WithdrawalCancellationTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawalCancellationRecordResult: WithdrawalCancellationRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawalCancellation: WithdrawalCancellation = {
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

export const initWithdrawalCancellations: WithdrawalCancellation[] = [];

export const initWithdrawalCancellationTaskSummary: WithdrawalCancellationTaskSummary = {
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
    document: initWithdrawalCancellation,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended
};
