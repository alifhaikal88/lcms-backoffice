import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {UniversityCode} from "@app/shared/models/university-code.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface DeathWithdrawal extends Withdrawal {
    universityCode: UniversityCode | null;
}

export interface DeathWithdrawalResult {
    totalSize: number;
    data: DeathWithdrawal[];
}

export interface DeathWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface DeathWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface DeathWithdrawalSearchSummaryResult {
    totalSize: number;
    data: DeathWithdrawalSearchSummary[];
}

export interface DeathWithdrawalRecordSummaryResult {
    totalSize: number;
    data: DeathWithdrawalRecordSummary[];
}

export interface DeathWithdrawalTaskSummary extends Task {
    document: DeathWithdrawal;
    universityCode: UniversityCode;
}

export interface DeathWithdrawalTaskSummaryResult {
    totalSize: number;
    data: DeathWithdrawalTaskSummary[];
}

export const initDeathWithdrawalResult: DeathWithdrawalResult = {
    data: [], totalSize: 0
};

export const initDeathWithdrawalTaskResult: DeathWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initDeathWithdrawalRecordResult: DeathWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initDeathWithdrawal: DeathWithdrawal = {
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

export const initDeathWithdrawals: DeathWithdrawal[] = [];

export const initDeathWithdrawalTaskSummary: DeathWithdrawalTaskSummary = {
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
    document: initDeathWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
