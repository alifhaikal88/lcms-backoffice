import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {DischargeCode} from "@app/shared/models/discharge-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface DeathWithdrawal extends Withdrawal {
    dischargeCode: DischargeCode | null;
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
    dischargeCode: DischargeCode;
    contributor: Contributor;
    account: ContributorAccount;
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

export const initDeathWithdrawals: DeathWithdrawal[] = [];

export const initDeathWithdrawalTaskSummary: DeathWithdrawalTaskSummary = {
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
    document: initDeathWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
