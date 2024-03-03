import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface WithdrawalTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface WithdrawalTransactionResult {
    data: WithdrawalTransaction[];
    totalSize: number;
    page: number;
}

export const initWithdrawalTransaction: WithdrawalTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initWithdrawalTransactions: WithdrawalTransaction[] = [];

export const initWithdrawalTransactionResult: WithdrawalTransactionResult = {
    data: [], totalSize: 0, page: 0
};
