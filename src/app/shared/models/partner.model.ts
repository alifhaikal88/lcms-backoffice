import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {BankCode} from "@app/shared/models/bank-code.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {PartnerStatus} from "@app/shared/models/partner-status.enum";

export interface Partner extends MetaObject {
    uuid: string;
    name: string;
    identityNo: string;
    phone: string;
    mobile: string;
    email: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    bankAccountNo: string;
    bankCode: BankCode;
    paymentMethod: PaymentMethod;
    partnerStatus: PartnerStatus;
    // transient
    currentBalance: number;
}

export interface PartnerResult {
    data: Partner[];
    totalSize: number;
    page: number;
}

export const initPartners: Partner[] = [];

export const initPartner: Partner = {
    currentBalance: 0,
    partnerStatus: undefined,
    address1: "",
    address2: "",
    address3: "",
    bankAccountNo: "",
    bankCode: undefined,
    email: "",
    identityNo: "",
    name: "",
    paymentMethod: undefined,
    phone: "",
    mobile: "",
    postcode: "",
    uuid: ""
};

export const initPartnerResult: PartnerResult = {
    data: [], totalSize: 0, page: 0
};


