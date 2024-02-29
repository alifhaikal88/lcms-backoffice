import {Staff} from '@app/shared/models/staff.model';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";

export interface EducationWithdrawal extends FlowObject {
    remarks: string;
    endDate: Date | null;
    requester: Staff | null;
}

export interface EducationWithdrawalResult {
    totalSize: number;
    data: EducationWithdrawal[];
}

export interface EducationWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface EducationWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface EducationWithdrawalSearchSummaryResult {
    totalSize: number;
    data: EducationWithdrawalSearchSummary[];
}

export interface EducationWithdrawalRecordSummaryResult {
    totalSize: number;
    data: EducationWithdrawalRecordSummary[];
}

export interface EducationWithdrawalTaskSummary extends Task {
    document: EducationWithdrawal;
    title: string;
}

export interface EducationWithdrawalTaskSummaryResult {
    totalSize: number;
    data: EducationWithdrawalTaskSummary[];
}

export const initEducationWithdrawalResult: EducationWithdrawalResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawalTaskResult: EducationWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawalRecordResult: EducationWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawal: EducationWithdrawal = {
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

export const initEducationWithdrawals: EducationWithdrawal[] = [];

export const initEducationWithdrawalTaskSummary: EducationWithdrawalTaskSummary = {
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
    document: initEducationWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
