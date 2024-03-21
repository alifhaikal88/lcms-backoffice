import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";

export interface ReferralPaymentRecipientTransaction extends MetaObject {
    debit: number;
    credit: number;
    accountCode: AccountCode | null;
    postedDate: Date | null;
}

export interface ReferralPaymentRecipientTransactionResult {
    data: ReferralPaymentRecipientTransaction[];
    totalSize: number;
    page: number;
}

export const initReferralPaymentRecipientTransaction: ReferralPaymentRecipientTransaction = {
    accountCode: undefined,
    createdDate: undefined,
    credit: 0,
    debit: 0,
    id: 0,
    label: "",
    metaState: undefined,
    modifiedDate: undefined, postedDate: undefined
};

export const initReferralPaymentRecipientTransactions: ReferralPaymentRecipientTransaction[] = [];

export const initReferralPaymentRecipientTransactionResult: ReferralPaymentRecipientTransactionResult = {
    data: [], totalSize: 0, page: 0
};
