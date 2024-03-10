import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {BankCode} from "@app/shared/models/bank-code.model";

export interface ReferralRecipient extends MetaObject {
    name: string;
    identityNo: string;
    mobile: string;
    phone: string;
    email: string;
    address: string;
    paymentMethod: PaymentMethod;
    bankAccountNo: string;
    bankCode: BankCode;
    amount: number;
}

export interface ReferralRecipientResult {
    data: ReferralRecipient[];
    totalSize: number;
    page: number;
}

export const initReferralRecipient: ReferralRecipient = {
    amount: 0,
    address: "",
    bankAccountNo: "",
    bankCode: undefined,
    email: "",
    identityNo: "",
    mobile: "",
    name: "",
    paymentMethod: undefined,
    phone: ""
};

export const initReferralRecipients: ReferralRecipient[] = [];

export const initReferralRecipientResult: ReferralRecipientResult = {
    data: [], totalSize: 0, page: 0
};
