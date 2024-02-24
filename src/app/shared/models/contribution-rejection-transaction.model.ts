import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributionRejectionTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ContributionRejectionTransactionResult {
    data: ContributionRejectionTransaction[];
    totalSize: number;
    page: number;
}

export const initContributionRejectionTransaction: ContributionRejectionTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initContributionRejectionTransactions: ContributionRejectionTransaction[] = [];

export const initContributionRejectionTransactionResult: ContributionRejectionTransactionResult = {
    data: [], totalSize: 0, page: 0
};
