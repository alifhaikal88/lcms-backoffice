import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {BusinessYear} from "@app/shared/models/business-year.model";
import {ReferralType} from "@app/shared/models/referral-type.enum";

export interface Referral extends FlowObject {
    totalAmount:number;
    referralType: ReferralType;
}

export interface ReferralResult {
    totalSize: number;
    data: Referral[];
}

export interface ReferralRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ReferralSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ReferralSearchSummaryResult {
    totalSize: number;
    data: ReferralSearchSummary[];
}

export interface ReferralRecordSummaryResult {
    totalSize: number;
    data: ReferralRecordSummary[];
}

export interface ReferralTaskSummary extends Task {
    document: Referral;
    referenceNo: string;
    description: string;
    referralType:ReferralType;
    totalAmount: number;
}

export interface ReferralTaskSummaryResult {
    totalSize: number;
    data: ReferralTaskSummary[];
}

export const initReferralResult: ReferralResult = {
    data: [], totalSize: 0
};

export const initReferralTaskResult: ReferralTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initReferralRecordResult: ReferralRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initReferral: Referral = {
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    referralType: ReferralType.DIVIDEND,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initReferrals: Referral[] = [];

export const initReferralTaskSummary: ReferralTaskSummary = {
    totalAmount: 0,
    referralType: undefined,
    uuid: "",
    cancelComment: "",
    candidate: "",
    createdDate: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    removeComment: "",
    id: null,
    taskId: "",
    taskName: "",
    assignee: "",
    referenceNo: "",
    sourceNo: "",
    description: "",
    document: initReferral,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended

};
