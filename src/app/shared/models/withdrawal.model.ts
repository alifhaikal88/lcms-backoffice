import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {PaymentBudget} from "@app/shared/models/payment-budget.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";
import {WithdrawalStatus} from "@app/shared/models/withdrawal-status.enum";
import {WithdrawalCategory} from "@app/shared/models/withdrawal-category.enum";

export interface Withdrawal extends FlowObject {
    militaryNo: string;
    entitledAmount: number;
    approvedAmount: number;
    requestedDate: Date;
    maturedDate: Date | null;
    contributionPortion: number;
    dividendPortion: number;
    paymentMethod: PaymentMethod;
    withdrawalCategory: WithdrawalCategory;
    withdrawalType: WithdrawalType;
    withdrawalSource: WithdrawalSource;
    withdrawalStatus: WithdrawalStatus;
    contributor: Contributor | null;
    account: ContributorAccount | null;
    budget: PaymentBudget | null;
}

export interface WithdrawalResult {
    totalSize: number;
    data: Withdrawal[];
}

export interface WithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface WithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface WithdrawalSearchSummaryResult {
    totalSize: number;
    data: WithdrawalSearchSummary[];
}

export interface WithdrawalRecordSummaryResult {
    totalSize: number;
    data: WithdrawalRecordSummary[];
}

export interface WithdrawalTaskSummary extends Task {
    document: Withdrawal;
    title: string;
}

export interface WithdrawalTaskSummaryResult {
    totalSize: number;
    data: WithdrawalTaskSummary[];
}

export const initWithdrawalResult: WithdrawalResult = {
    data: [], totalSize: 0
};

export const initWithdrawalTaskResult: WithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawalRecordResult: WithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initWithdrawal: Withdrawal = {
    maturedDate: undefined, requestedDate: undefined,
    withdrawalCategory: undefined,
    contributionPortion: 0,
    dividendPortion: 0,
    withdrawalStatus: undefined,
    withdrawalSource: undefined,
    withdrawalType: undefined,
    budget: undefined, paymentMethod: undefined,
    approvedAmount: 0, entitledAmount: 0,
    uuid: "",
    description: "", account: undefined,
    referenceNo: "",
    militaryNo: "",
    contributor: null,
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};

export const initWithdrawals: Withdrawal[] = [];

export const initWithdrawalTaskSummary: WithdrawalTaskSummary = {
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
    document: initWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
