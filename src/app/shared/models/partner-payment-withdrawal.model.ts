import {MetaObject} from "@app/shared/models/meta-object.model";
import {AccountCode} from "@app/shared/models/account-code.model";
import {Withdrawal} from "@app/shared/models/withdrawal.model";

export interface PartnerPaymentWithdrawal extends MetaObject {
    withdrawal: Withdrawal;
}

export interface PartnerPaymentWithdrawalResult {
    data: PartnerPaymentWithdrawal[];
    totalSize: number;
    page: number;
}

export const initPartnerPaymentWithdrawal: PartnerPaymentWithdrawal = {
    withdrawal: undefined
};

export const initPartnerPaymentWithdrawals: PartnerPaymentWithdrawal[] = [];

export const initPartnerPaymentWithdrawalResult: PartnerPaymentWithdrawalResult = {
    data: [], totalSize: 0, page: 0
};
