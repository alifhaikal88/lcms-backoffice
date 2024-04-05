import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Partner} from "@app/shared/models/partner.model";
import {PartnerPaymentType} from "@app/shared/models/partner-payment-type.enum";

export interface PartnerPayment extends FlowObject {
    totalAmount: number;
    partner: Partner;
    paymentType: PartnerPaymentType;
}

export interface PartnerPaymentResult {
    totalSize: number;
    data: PartnerPayment[];
}

export interface PartnerPaymentRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface PartnerPaymentSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface PartnerPaymentSearchSummaryResult {
    totalSize: number;
    data: PartnerPaymentSearchSummary[];
}

export interface PartnerPaymentRecordSummaryResult {
    totalSize: number;
    data: PartnerPaymentRecordSummary[];
}

export interface PartnerPaymentTaskSummary extends Task {
    document: PartnerPayment;
    referenceNo: string;
    description: string;
    partner: Partner;
    totalAmount: number;
}

export interface PartnerPaymentTaskSummaryResult {
    totalSize: number;
    data: PartnerPaymentTaskSummary[];
}

export const initPartnerPaymentResult: PartnerPaymentResult = {
    data: [], totalSize: 0
};

export const initPartnerPaymentTaskResult: PartnerPaymentTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initPartnerPaymentRecordResult: PartnerPaymentRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initPartnerPayment: PartnerPayment = {
    paymentType: undefined,
    partner: undefined,
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowData: undefined,
    flowState: undefined,
    id: undefined,
    label: "",
    metaState: undefined,
    modifiedDate: undefined,
    queryComment: "",
    queryFlowState: undefined,
    referenceNo: "",
    removeComment: "",
    sourceNo: ""
};

export const initPartnerPayments: PartnerPayment[] = [];

export const initPartnerPaymentTaskSummary: PartnerPaymentTaskSummary = {
    totalAmount: 0,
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
    document: initPartnerPayment,
    flowData: initFlowData,
    flowState: FlowState.DRAFTED,
    // extended
    partner: undefined,
};
