import {Staff} from '@app/shared/models/staff.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";

export interface HajjWithdrawal extends FlowObject {
    remarks: string;
    endDate: Date | null;
    requester: Staff | null;
}

export interface HajjWithdrawalResult {
    totalSize: number;
    data: HajjWithdrawal[];
}

export interface HajjWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface HajjWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface HajjWithdrawalSearchSummaryResult {
    totalSize: number;
    data: HajjWithdrawalSearchSummary[];
}

export interface HajjWithdrawalRecordSummaryResult {
    totalSize: number;
    data: HajjWithdrawalRecordSummary[];
}

export interface HajjWithdrawalTaskSummary extends Task {
    document: HajjWithdrawal;
    title: string;
}

export interface HajjWithdrawalTaskSummaryResult {
    totalSize: number;
    data: HajjWithdrawalTaskSummary[];
}

export const initHajjWithdrawalResult: HajjWithdrawalResult = {
    data: [], totalSize: 0
};

export const initHajjWithdrawalTaskResult: HajjWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initHajjWithdrawalRecordResult: HajjWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initHajjWithdrawal: HajjWithdrawal = {
    uuid: "",
    description: "",
    endDate: null,
    referenceNo: "",
    remarks: "",
    requester: null,
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initHajjWithdrawals: HajjWithdrawal[] = [];

export const initHajjWithdrawalTaskSummary: HajjWithdrawalTaskSummary = {
    uuid: "",
    candidate: "",
    createdDate: undefined,
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    title: "",
    document: initHajjWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
