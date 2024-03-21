import {MetaObject} from "@app/shared/models/meta-object.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {BankCode} from "@app/shared/models/bank-code.model";

export interface ReferralPaymentRecipient extends MetaObject {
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

export interface ReferralPaymentRecipientResult {
    data: ReferralPaymentRecipient[];
    totalSize: number;
    page: number;
}

export const initReferralPaymentRecipient: ReferralPaymentRecipient = {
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

export const initReferralPaymentRecipients: ReferralPaymentRecipient[] = [];

export const initReferralPaymentRecipientResult: ReferralPaymentRecipientResult = {
    data: [], totalSize: 0, page: 0
};
