import {MetaObject} from "@app/shared/models/meta-object.model";
import {Voucher} from "@app/shared/models/voucher.model";
import {DisbursementItemStatus} from "@app/shared/models/disbursement-item-status.enum";

export interface DisbursementItem extends MetaObject {
    uuid: string;
    disbursementNo: string;
    disbursementDate: Date;
    reconciledDate: Date;
    voucherNo?: string;
    description: string;
    totalAmount?: number;
    itemStatus: DisbursementItemStatus;
    voucher: Voucher;
}

export interface DisbursementItemResult {
    data: DisbursementItem[],
    totalSize: number
}

export const initDisbursementItem: DisbursementItem = {
    itemStatus: undefined,
    description: "",
    disbursementDate: undefined,
    disbursementNo: "",
    reconciledDate: undefined,
    uuid: "",
    voucher: undefined
};

export const initDisbursementItems: DisbursementItem[] = [];

export const initDisbursementItemResult: DisbursementItemResult = {
    data: [], totalSize: 0
};
