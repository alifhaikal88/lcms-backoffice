import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ReceiptTransactionQueue extends MetaObject {
    sourceNo: string;
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ReceiptTransactionQueueResult {
    data: ReceiptTransactionQueue[];
    totalSize: number;
    page: number;
}

export const initReceiptTransactionQueue: ReceiptTransactionQueue = {
    sourceNo: "",
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initReceiptTransactionQueues: ReceiptTransactionQueue[] = [];

export const initReceiptTransactionQueueResult: ReceiptTransactionQueueResult = {
    data: [], totalSize: 0, page: 0
};
