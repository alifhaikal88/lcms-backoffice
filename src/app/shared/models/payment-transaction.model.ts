import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface PaymentTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface PaymentTransactionResult {
    data: PaymentTransaction[];
    totalSize: number;
    page: number;
}

export const initPaymentTransaction: PaymentTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initPaymentTransactions: PaymentTransaction[] = [];

export const initPaymentTransactionResult: PaymentTransactionResult = {
    data: [], totalSize: 0, page: 0
};
