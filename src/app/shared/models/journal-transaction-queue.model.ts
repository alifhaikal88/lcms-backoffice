import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface JournalTransactionQueue extends MetaObject {
    sourceNo: string;
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface JournalTransactionQueueResult {
    data: JournalTransactionQueue[];
    totalSize: number;
    page: number;
}

export const initJournalTransactionQueue: JournalTransactionQueue = {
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

export const initJournalTransactionQueues: JournalTransactionQueue[] = [];

export const initJournalTransactionQueueResult: JournalTransactionQueueResult = {
    data: [], totalSize: 0, page: 0
};
