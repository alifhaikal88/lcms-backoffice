import {MetaObject} from "@app/shared/models/meta-object.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {Voucher} from "@app/shared/models/voucher.model";
import {DisbursementState} from "@app/payment/disbursements/store/disbursement.state";
import {DisbursementStatus} from "@app/shared/models/disbursement-status.enum";

export interface Disbursement extends MetaObject {
    uuid: string;
    batchNo: string;
    generated?: boolean;
    generatedDate?: Date;
    disbursed?: boolean;
    disbursedDate?: Date;
    totalAmount: number;
    totalRecord: number;
    // disbursedBy?: User;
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
    generated: false,
    generatedDate: null,
    disbursed: false,
    disbursedDate: null,
    totalAmount: 0,
    paymentMethod: PaymentMethod.EFT
};
