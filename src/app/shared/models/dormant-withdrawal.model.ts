import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DormantWithdrawal extends Withdrawal {
    dischargeCode: DischargeCode | null;
}

export interface DormantWithdrawalResult {
    totalSize: number;
    data: DormantWithdrawal[];
}

export interface DormantWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface DormantWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface DormantWithdrawalSearchSummaryResult {
    totalSize: number;
    data: DormantWithdrawalSearchSummary[];
}

export interface DormantWithdrawalRecordSummaryResult {
    totalSize: number;
    data: DormantWithdrawalRecordSummary[];
}

export interface DormantWithdrawalTaskSummary extends Task {
    document: DormantWithdrawal;
    dischargeCode: DischargeCode;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface DormantWithdrawalTaskSummaryResult {
    totalSize: number;
    data: DormantWithdrawalTaskSummary[];
}

export const initDormantWithdrawalResult: DormantWithdrawalResult = {
    data: [], totalSize: 0
};

export const initDormantWithdrawalTaskResult: DormantWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initDormantWithdrawalRecordResult: DormantWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initDormantWithdrawal: DormantWithdrawal = {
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

export const initDormantWithdrawals: DormantWithdrawal[] = [];

export const initDormantWithdrawalTaskSummary: DormantWithdrawalTaskSummary = {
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
    document: initDormantWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
