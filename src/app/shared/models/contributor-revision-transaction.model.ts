import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributorRevisionTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ContributorRevisionTransactionResult {
    data: ContributorRevisionTransaction[];
    totalSize: number;
    page: number;
}

export const initContributorRevisionTransaction: ContributorRevisionTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initContributorRevisionTransactions: ContributorRevisionTransaction[] = [];

export const initContributorRevisionTransactionResult: ContributorRevisionTransactionResult = {
    data: [], totalSize: 0, page: 0
};
