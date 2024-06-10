import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface HousingWithdrawal extends Withdrawal {
}

export interface HousingWithdrawalResult {
    totalSize: number;
    data: HousingWithdrawal[];
}

export interface HousingWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface HousingWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface HousingWithdrawalSearchSummaryResult {
    totalSize: number;
    data: HousingWithdrawalSearchSummary[];
}

export interface HousingWithdrawalRecordSummaryResult {
    totalSize: number;
    data: HousingWithdrawalRecordSummary[];
}

export interface HousingWithdrawalTaskSummary extends Task {
    document: HousingWithdrawal;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface HousingWithdrawalTaskSummaryResult {
    totalSize: number;
    data: HousingWithdrawalTaskSummary[];
}

export const initHousingWithdrawalResult: HousingWithdrawalResult = {
    data: [], totalSize: 0
};

export const initHousingWithdrawalTaskResult: HousingWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initHousingWithdrawalRecordResult: HousingWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initHousingWithdrawal: HousingWithdrawal = {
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
    referenceNo: "",
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initHousingWithdrawals: HousingWithdrawal[] = [];

export const initHousingWithdrawalTaskSummary: HousingWithdrawalTaskSummary = {
    account: undefined, contributor: undefined,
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
    document: initHousingWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
