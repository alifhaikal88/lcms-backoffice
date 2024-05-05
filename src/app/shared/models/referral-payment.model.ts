import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Payment} from "@app/shared/models/payment.model";
import {PaymentCategory} from "@app/shared/models/payment-category.enum";
import {PaymentType} from "@app/shared/models/payment-type.enum";

export interface ReferralPayment extends Payment {
}

export interface ReferralPaymentResult {
    totalSize: number;
    data: ReferralPayment[];
}

export interface ReferralPaymentRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface ReferralPaymentSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface ReferralPaymentSearchSummaryResult {
    totalSize: number;
    data: ReferralPaymentSearchSummary[];
}

export interface ReferralPaymentRecordSummaryResult {
    totalSize: number;
    data: ReferralPaymentRecordSummary[];
}

export interface ReferralPaymentTaskSummary extends Task {
    document: ReferralPayment;
    referenceNo: string;
    description: string;
    paymentCategory: PaymentCategory;
    paymentType: PaymentType;
    totalAmount: number;
}

export interface ReferralPaymentTaskSummaryResult {
    totalSize: number;
    data: ReferralPaymentTaskSummary[];
}

export const initReferralPaymentResult: ReferralPaymentResult = {
    data: [], totalSize: 0
};

export const initReferralPaymentTaskResult: ReferralPaymentTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initReferralPaymentRecordResult: ReferralPaymentRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initReferralPayment: ReferralPayment = {
    paymentCategory: undefined,
    registeredDate: undefined,
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    paymentType: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initReferralPayments: ReferralPayment[] = [];

export const initReferralPaymentTaskSummary: ReferralPaymentTaskSummary = {
    paymentCategory: undefined,
    totalAmount: 0,
    paymentType: undefined,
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
    document: initReferralPayment,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED
    // extended

};
