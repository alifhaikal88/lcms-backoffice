import {MetaObject} from "@app/shared/models/meta-object.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {BankCode} from "@app/shared/models/bank-code.model";
import {StateCode} from "@app/shared/models/state-code.model";
import {
    initReferralPaymentRecipientEntries,
    ReferralPaymentRecipientEntry
} from "@app/shared/models/referral-payment-recipient-entry.model";

export interface ReferralPaymentRecipient extends MetaObject {
    name: string;
    identityNo: string;
    mobile: string;
    phone: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode;
    paymentMethod: PaymentMethod;
    bankAccountNo: string;
    bankCode: BankCode;
    amount: number;
    entries: ReferralPaymentRecipientEntry[]; // transient
}

export interface ReferralPaymentRecipientResult {
    data: ReferralPaymentRecipient[];
    totalSize: number;
    page: number;
}

export const initReferralPaymentRecipient: ReferralPaymentRecipient = {
    entries: initReferralPaymentRecipientEntries,
    postcode: "", stateCode: undefined,
    address1: "", address2: "", address3: "",
    amount: 0,
    bankAccountNo: "",
    bankCode: undefined,
    email: "",
    identityNo: "",
    mobile: "",
    name: "",
    paymentMethod: undefined,
    phone: ""
};

export const initReferralPaymentRecipients: ReferralPaymentRecipient[] = [];

export const initReferralPaymentRecipientResult: ReferralPaymentRecipientResult = {
    data: [], totalSize: 0, page: 0
};
