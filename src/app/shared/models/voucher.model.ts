import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {Record} from '@app/shared/models/record.model';
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {VoucherType} from "@app/shared/models/voucher-type.enum";
import {VoucherStatus} from "@app/shared/models/voucher-status.enum";
import {BankCode} from "@app/shared/models/bank-code.model";
import {MetaObject} from "@app/shared/models/meta-object.model";

export interface Voucher extends MetaObject {
    uuid: string;
    voucherNo: string;
    sourceNo: string;
    sourceId: number;
    description: string;
    totalAmount: number;
    cancelComment: string;
    removeComment: string;
    voucherDate: Date;
    voucherType: VoucherType;
    voucherStatus: VoucherStatus;

    name: string;
    identityNo: string;
    mobile: string;
    phone: string;
    email: string;
    address: string;
    paymentMethod: PaymentMethod;
    bankAccountNo: string;
    bankCode: BankCode;
}

export interface VoucherResult {
    totalSize: number;
    data: Voucher[];
}

export interface VoucherRecordSummary extends Record {
    title: string;
    flowState: FlowState;
}

export interface VoucherSearchSummary {
    referenceNo: string;
    description: string;
    title: string;
}

export interface VoucherSearchSummaryResult {
    totalSize: number;
    data: VoucherSearchSummary[];
}

export interface VoucherRecordSummaryResult {
    totalSize: number;
    data: VoucherRecordSummary[];
}

export interface VoucherTaskSummary extends Task {
    document: Voucher;
    title: string;
}

export const initVoucherResult: VoucherResult = {
    data: [], totalSize: 0
};

export const initVoucherRecordResult: VoucherRecordSummaryResult = {
    data: [], totalSize: 0
};

export const initVoucher: Voucher = {
    address: "",
    bankAccountNo: "",
    bankCode: undefined,
    cancelComment: "",
    description: "",
    email: "",
    identityNo: "",
    mobile: "",
    name: "",
    paymentMethod: undefined,
    phone: "",
    removeComment: "",
    sourceId: 0,
    sourceNo: "",
    totalAmount: 0,
    uuid: "",
    voucherDate: undefined,
    voucherNo: "",
    voucherStatus: undefined,
    voucherType: undefined
};

export const initVouchers: Voucher[] = [];
