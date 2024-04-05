import {
    initPartnerPayment,
    initPartnerPaymentRecordResult,
    initPartnerPaymentResult,
    initPartnerPayments,
    initPartnerPaymentTaskResult,
    initPartnerPaymentTaskSummary,
    PartnerPayment,
    PartnerPaymentRecordSummaryResult,
    PartnerPaymentResult,
    PartnerPaymentTaskSummary,
    PartnerPaymentTaskSummaryResult
} from '@app/shared/models/partner-payment.model';
import {
    initPartnerPaymentTransactions,
    PartnerPaymentTransaction
} from "@app/shared/models/partner-payment-transaction.model";
import {initWithdrawal, initWithdrawals, Withdrawal} from "@app/shared/models/withdrawal.model";
import {
    initPartnerPaymentWithdrawals,
    PartnerPaymentWithdrawal
} from "@app/shared/models/partner-payment-withdrawal.model";

export interface PartnerPaymentState {
    partnerPaymentTaskResult: PartnerPaymentTaskSummaryResult;
    partnerPaymentTask: PartnerPaymentTaskSummary;
    partnerPaymentRecordResult: PartnerPaymentRecordSummaryResult;
    partnerPaymentResult: PartnerPaymentResult;
    partnerPayment: PartnerPayment;
    partnerPaymentAssignedTaskCount: number;
    partnerPaymentPooledTaskCount: number;
    partnerPayments: PartnerPayment[],
    partnerPaymentWithdrawals: PartnerPaymentWithdrawal[];
    partnerPaymentTransactions: PartnerPaymentTransaction[];
    undisbursedWithdrawals: Withdrawal[];
}

export const initState: PartnerPaymentState = {
    partnerPaymentTaskResult: initPartnerPaymentTaskResult,
    partnerPaymentTask: initPartnerPaymentTaskSummary,
    partnerPaymentRecordResult: initPartnerPaymentRecordResult,
    partnerPaymentResult: initPartnerPaymentResult,
    partnerPayment: initPartnerPayment,
    partnerPaymentAssignedTaskCount: 0,
    partnerPaymentPooledTaskCount: 0,
    partnerPayments: initPartnerPayments,
    partnerPaymentWithdrawals: initPartnerPaymentWithdrawals,
    partnerPaymentTransactions: initPartnerPaymentTransactions,
    undisbursedWithdrawals: initWithdrawals,
};
