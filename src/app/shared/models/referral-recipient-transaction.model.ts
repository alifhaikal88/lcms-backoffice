import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ReferralRecipientTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ReferralRecipientTransactionResult {
    data: ReferralRecipientTransaction[];
    totalSize: number;
    page: number;
}

export const initReferralRecipientTransaction: ReferralRecipientTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initReferralRecipientTransactions: ReferralRecipientTransaction[] = [];

export const initReferralRecipientTransactionResult: ReferralRecipientTransactionResult = {
    data: [], totalSize: 0, page: 0
};
