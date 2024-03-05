import {MetaObject} from "@app/shared/models/meta-object.model";
import {DisbursementStatus} from "@app/shared/models/disbursement-status.enum";
import {Voucher} from "@app/shared/models/voucher.model";
import {Disbursement} from "@app/shared/models/disbursement.model";

export interface DisbursementItem extends MetaObject {
    uuid: string;
    disbursementNo: string;
    disbursementDate: Date;
    reconciledDate: Date;
    voucherNo?: string;
    description: string;
    smsDate?: Date;
    emailDate?: Date;
    totalAmount?: number;
    disbursementStatus: DisbursementStatus;
    voucher: Voucher;
}

export interface DisbursementItemResult {
    data: DisbursementItem[],
    totalSize: number
}

export const initDisbursementItem: DisbursementItem = {
    description: "",
    disbursementDate: undefined,
    disbursementNo: "",
    disbursementStatus: undefined,
    reconciledDate: undefined,
    uuid: "",
    voucher: undefined
};

export const initDisbursementItems: DisbursementItem[] = [];

export const initDisbursementItemResult: DisbursementItemResult = {
    data: [], totalSize: 0
};
