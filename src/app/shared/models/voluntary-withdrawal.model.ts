import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {UniversityCode} from "@app/shared/models/university-code.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface VoluntaryWithdrawal extends Withdrawal {
    universityCode: UniversityCode | null;
}

export interface VoluntaryWithdrawalResult {
    totalSize: number;
    data: VoluntaryWithdrawal[];
}

export interface VoluntaryWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface VoluntaryWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface VoluntaryWithdrawalSearchSummaryResult {
    totalSize: number;
    data: VoluntaryWithdrawalSearchSummary[];
}

export interface VoluntaryWithdrawalRecordSummaryResult {
    totalSize: number;
    data: VoluntaryWithdrawalRecordSummary[];
}

export interface VoluntaryWithdrawalTaskSummary extends Task {
    document: VoluntaryWithdrawal;
    universityCode: UniversityCode;
}

export interface VoluntaryWithdrawalTaskSummaryResult {
    totalSize: number;
    data: VoluntaryWithdrawalTaskSummary[];
}

export const initVoluntaryWithdrawalResult: VoluntaryWithdrawalResult = {
    data: [], totalSize: 0
};

export const initVoluntaryWithdrawalTaskResult: VoluntaryWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initVoluntaryWithdrawalRecordResult: VoluntaryWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initVoluntaryWithdrawal: VoluntaryWithdrawal = {
    maturedDate: undefined, requestedDate: undefined,
    withdrawalCategory: undefined,
    account: undefined,
    approvedAmount: 0,
    budget: undefined,
    contributionPortion: 0,
    contributor: undefined,
    dividendPortion: 0,
    entitledAmount: 0,
    militaryId: "",
    paymentMethod: undefined,
    withdrawalSource: undefined,
    withdrawalStatus: undefined,
    withdrawalType: undefined,
    universityCode: undefined,
    uuid: "",
    description: "",
    referenceNo: "",
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initVoluntaryWithdrawals: VoluntaryWithdrawal[] = [];

export const initVoluntaryWithdrawalTaskSummary: VoluntaryWithdrawalTaskSummary = {
    universityCode: undefined,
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
    document: initVoluntaryWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
