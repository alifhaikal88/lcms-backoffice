import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface HajjWithdrawal extends Withdrawal {
    departureDate: Date | null;
    arrivalDate: Date | null;
    verifiedDate: Date;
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
    militaryNo: string;
    name: string;
    verifiedDate: Date;
    document: HajjWithdrawal;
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
    arrivalDate: undefined, departureDate: undefined,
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
    uuid: "",
    description: "",
    verifiedDate: null,
    referenceNo: "",
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initHajjWithdrawals: HajjWithdrawal[] = [];

export const initHajjWithdrawalTaskSummary: HajjWithdrawalTaskSummary = {
    militaryNo: "", name: "",
    verifiedDate: undefined,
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
    document: initHajjWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
