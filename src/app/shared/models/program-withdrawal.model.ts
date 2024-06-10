import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Program} from "@app/shared/models/program.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ProgramWithdrawal extends Withdrawal {
    program: Program;
}

export interface ProgramWithdrawalResult {
    totalSize: number;
    data: ProgramWithdrawal[];
}

export interface ProgramWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ProgramWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ProgramWithdrawalSearchSummaryResult {
    totalSize: number;
    data: ProgramWithdrawalSearchSummary[];
}

export interface ProgramWithdrawalRecordSummaryResult {
    totalSize: number;
    data: ProgramWithdrawalRecordSummary[];
}

export interface ProgramWithdrawalTaskSummary extends Task {
    document: ProgramWithdrawal;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface ProgramWithdrawalTaskSummaryResult {
    totalSize: number;
    data: ProgramWithdrawalTaskSummary[];
}

export const initProgramWithdrawalResult: ProgramWithdrawalResult = {
    data: [], totalSize: 0
};

export const initProgramWithdrawalTaskResult: ProgramWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initProgramWithdrawalRecordResult: ProgramWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initProgramWithdrawal: ProgramWithdrawal = {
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
    description: "", account: undefined, program: undefined,
    referenceNo: "",
    militaryNo: "",
    contributor: null,
    sourceNo: "",
    flowData: initFlowData,
    flowState: FlowState.DRAFTED

};

export const initProgramWithdrawals: ProgramWithdrawal[] = [];

export const initProgramWithdrawalTaskSummary: ProgramWithdrawalTaskSummary = {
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
    document: initProgramWithdrawal,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
