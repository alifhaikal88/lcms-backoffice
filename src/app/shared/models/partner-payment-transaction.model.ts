import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface PartnerPaymentTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface PartnerPaymentTransactionResult {
    data: PartnerPaymentTransaction[];
    totalSize: number;
    page: number;
}

export const initPartnerPaymentTransaction: PartnerPaymentTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initPartnerPaymentTransactions: PartnerPaymentTransaction[] = [];

export const initPartnerPaymentTransactionResult: PartnerPaymentTransactionResult = {
    data: [], totalSize: 0, page: 0
};
