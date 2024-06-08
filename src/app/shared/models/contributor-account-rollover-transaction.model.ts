import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributorAccountRolloverTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ContributorAccountRolloverTransactionResult {
    data: ContributorAccountRolloverTransaction[];
    totalSize: number;
    page: number;
}

export const initContributorAccountRolloverTransaction: ContributorAccountRolloverTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initContributorAccountRolloverTransactions: ContributorAccountRolloverTransaction[] = [];

export const initContributorAccountRolloverTransactionResult: ContributorAccountRolloverTransactionResult = {
    data: [], totalSize: 0, page: 0
};
