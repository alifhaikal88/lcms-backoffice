import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DisabilityWithdrawal extends Withdrawal {
    dischargeCode: DischargeCode | null;
}

export interface DisabilityWithdrawalResult {
    totalSize: number;
    data: DisabilityWithdrawal[];
}

export interface DisabilityWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface DisabilityWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface DisabilityWithdrawalSearchSummaryResult {
    totalSize: number;
    data: DisabilityWithdrawalSearchSummary[];
}

export interface DisabilityWithdrawalRecordSummaryResult {
    totalSize: number;
    data: DisabilityWithdrawalRecordSummary[];
}

export interface DisabilityWithdrawalTaskSummary extends Task {
    document: DisabilityWithdrawal;
    dischargeCode: DischargeCode;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface DisabilityWithdrawalTaskSummaryResult {
    totalSize: number;
    data: DisabilityWithdrawalTaskSummary[];
}

export const initDisabilityWithdrawalResult: DisabilityWithdrawalResult = {
    data: [], totalSize: 0
};

export const initDisabilityWithdrawalTaskResult: DisabilityWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initDisabilityWithdrawalRecordResult: DisabilityWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initDisabilityWithdrawal: DisabilityWithdrawal = {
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

export const initDisabilityWithdrawals: DisabilityWithdrawal[] = [];

export const initDisabilityWithdrawalTaskSummary: DisabilityWithdrawalTaskSummary = {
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
    document: initDisabilityWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
