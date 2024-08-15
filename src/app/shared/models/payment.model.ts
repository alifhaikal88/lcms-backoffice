import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowdata} from "@app/shared/models/flowdata.model";
import {PaymentType} from "@app/shared/models/payment-type.enum";
import {PaymentCategory} from "@app/shared/models/payment-category.enum";

export interface Payment extends FlowObject {
    totalAmount:number;
    registeredDate:Date;
    paymentCategory: PaymentCategory;
    paymentType: PaymentType;
}

export interface PaymentResult {
    totalSize: number;
    data: Payment[];
}

export interface PaymentRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface PaymentSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface PaymentSearchSummaryResult {
    totalSize: number;
    data: PaymentSearchSummary[];
}

export interface PaymentRecordSummaryResult {
    totalSize: number;
    data: PaymentRecordSummary[];
}

export interface PaymentTaskSummary extends Task {
    document: Payment;
    referenceNo: string;
    description: string;
    paymentType:PaymentCategory;
    totalAmount: number;
}

export interface PaymentTaskSummaryResult {
    totalSize: number;
    data: PaymentTaskSummary[];
}

export const initPaymentResult: PaymentResult = {
    data: [], totalSize: 0
};

export const initPaymentTaskResult: PaymentTaskSummaryResult = {
    data: [], totalSize: 0
};

export const initPaymentRecordResult: PaymentRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initPayment: Payment = {
    paymentCategory: undefined,
    registeredDate: undefined,
    totalAmount: 0,
    uuid: "",
    cancelComment: "",
    createdDate: undefined,
    description: "",
    flowdata: undefined,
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

export const initPayments: Payment[] = [];

export const initPaymentTaskSummary: PaymentTaskSummary = {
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
    document: initPayment,
    flowdata: initFlowdata,
    flowState: FlowState.DRAFTED
    // extended

};
