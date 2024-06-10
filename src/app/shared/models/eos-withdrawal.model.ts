import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface EosWithdrawal extends Withdrawal {
    dischargeCode: DischargeCode | null;
}

export interface EosWithdrawalResult {
    totalSize: number;
    data: EosWithdrawal[];
}

export interface EosWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface EosWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface EosWithdrawalSearchSummaryResult {
    totalSize: number;
    data: EosWithdrawalSearchSummary[];
}

export interface EosWithdrawalRecordSummaryResult {
    totalSize: number;
    data: EosWithdrawalRecordSummary[];
}

export interface EosWithdrawalTaskSummary extends Task {
    document: EosWithdrawal;
    dischargeCode: DischargeCode;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface EosWithdrawalTaskSummaryResult {
    totalSize: number;
    data: EosWithdrawalTaskSummary[];
}

export const initEosWithdrawalResult: EosWithdrawalResult = {
    data: [], totalSize: 0
};

export const initEosWithdrawalTaskResult: EosWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initEosWithdrawalRecordResult: EosWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initEosWithdrawal: EosWithdrawal = {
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
    dischargeCode: undefined,
    uuid: "",
    description: "",
    referenceNo: "",
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initEosWithdrawals: EosWithdrawal[] = [];

export const initEosWithdrawalTaskSummary: EosWithdrawalTaskSummary = {
    account: undefined, contributor: undefined,
    dischargeCode: undefined,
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
    document: initEosWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
