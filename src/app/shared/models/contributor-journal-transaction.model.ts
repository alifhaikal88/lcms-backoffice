import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ContributorJournalTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ContributorJournalTransactionResult {
    data: ContributorJournalTransaction[];
    totalSize: number;
    page: number;
}

export const initContributorJournalTransaction: ContributorJournalTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initContributorJournalTransactions: ContributorJournalTransaction[] = [];

export const initContributorJournalTransactionResult: ContributorJournalTransactionResult = {
    data: [], totalSize: 0, page: 0
};
