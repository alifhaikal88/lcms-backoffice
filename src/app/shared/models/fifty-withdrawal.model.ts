import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {UniversityCode} from "@app/shared/models/university-code.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface FiftyWithdrawal extends Withdrawal {
    universityCode: UniversityCode | null;
}

export interface FiftyWithdrawalResult {
    totalSize: number;
    data: FiftyWithdrawal[];
}

export interface FiftyWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface FiftyWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface FiftyWithdrawalSearchSummaryResult {
    totalSize: number;
    data: FiftyWithdrawalSearchSummary[];
}

export interface FiftyWithdrawalRecordSummaryResult {
    totalSize: number;
    data: FiftyWithdrawalRecordSummary[];
}

export interface FiftyWithdrawalTaskSummary extends Task {
    document: FiftyWithdrawal;
    universityCode: UniversityCode;
}

export interface FiftyWithdrawalTaskSummaryResult {
    totalSize: number;
    data: FiftyWithdrawalTaskSummary[];
}

export const initFiftyWithdrawalResult: FiftyWithdrawalResult = {
    data: [], totalSize: 0
};

export const initFiftyWithdrawalTaskResult: FiftyWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initFiftyWithdrawalRecordResult: FiftyWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initFiftyWithdrawal: FiftyWithdrawal = {
    maturedDate: undefined, requestedDate: undefined,
    withdrawalCategory: undefined,
    account: undefined,
    approvedAmount: 0,
    budget: undefined,
    contributionPortion: 0,
    contributor: undefined,
    dividendPortion: 0,
    entitledAmount: 0,
    militaryNo: "",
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

export const initFiftyWithdrawals: FiftyWithdrawal[] = [];

export const initFiftyWithdrawalTaskSummary: FiftyWithdrawalTaskSummary = {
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
    document: initFiftyWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
