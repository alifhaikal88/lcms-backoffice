import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributorAccountJournalTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ContributorAccountJournalTransactionResult {
    data: ContributorAccountJournalTransaction[];
    totalSize: number;
    page: number;
}

export const initContributorAccountJournalTransaction: ContributorAccountJournalTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initContributorAccountJournalTransactions: ContributorAccountJournalTransaction[] = [];

export const initContributorAccountJournalTransactionResult: ContributorAccountJournalTransactionResult = {
    data: [], totalSize: 0, page: 0
};
