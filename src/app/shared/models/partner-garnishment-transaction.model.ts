import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface PartnerGarnishmentTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface PartnerGarnishmentTransactionResult {
    data: PartnerGarnishmentTransaction[];
    totalSize: number;
    page: number;
}

export const initPartnerGarnishmentTransaction: PartnerGarnishmentTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initPartnerGarnishmentTransactions: PartnerGarnishmentTransaction[] = [];

export const initPartnerGarnishmentTransactionResult: PartnerGarnishmentTransactionResult = {
    data: [], totalSize: 0, page: 0
};
