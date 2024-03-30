import {MetaObject} from "@app/shared/models/meta-object.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {DisbursementStatus} from "@app/shared/models/disbursement-status.enum";

export interface Disbursement extends MetaObject {
    uuid: string;
    batchNo: string;
    generatedDate?: Date;
    disbursedDate?: Date;
    totalAmount: number;
    totalRecord: number;
    paymentMethod: PaymentMethod;
    disbursementStatus: DisbursementStatus
}

export interface DisbursementResult {
    totalSize: number;
    data: Disbursement[];
}

export const initDisbursementResult: DisbursementResult = {
    data: [], totalSize: 0
};

export const initDisbursement: Disbursement = {
    totalRecord: 0,
    disbursementStatus: undefined,
    batchNo: "", uuid: "",
    id: null,
    generatedDate: null,
    disbursedDate: null,
    totalAmount: 0,
    paymentMethod: PaymentMethod.EFT
};
