import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {UniversityCode} from "@app/shared/models/university-code.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface EducationWithdrawal extends Withdrawal {
    universityCode: UniversityCode | null;
}

export interface EducationWithdrawalResult {
    totalSize: number;
    data: EducationWithdrawal[];
}

export interface EducationWithdrawalRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface EducationWithdrawalSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface EducationWithdrawalSearchSummaryResult {
    totalSize: number;
    data: EducationWithdrawalSearchSummary[];
}

export interface EducationWithdrawalRecordSummaryResult {
    totalSize: number;
    data: EducationWithdrawalRecordSummary[];
}

export interface EducationWithdrawalTaskSummary extends Task {
    document: EducationWithdrawal;
    universityCode: UniversityCode;
    contributor: Contributor;
    account: ContributorAccount;
}

export interface EducationWithdrawalTaskSummaryResult {
    totalSize: number;
    data: EducationWithdrawalTaskSummary[];
}

export const initEducationWithdrawalResult: EducationWithdrawalResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawalTaskResult: EducationWithdrawalTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawalRecordResult: EducationWithdrawalRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initEducationWithdrawal: EducationWithdrawal = {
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

export const initEducationWithdrawals: EducationWithdrawal[] = [];

export const initEducationWithdrawalTaskSummary: EducationWithdrawalTaskSummary = {
    document: undefined,
    account: undefined, contributor: undefined,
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
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
};
