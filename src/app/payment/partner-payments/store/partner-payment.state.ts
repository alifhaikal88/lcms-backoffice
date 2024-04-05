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

export interface PartnerPaymentState {
    partnerPaymentTaskResult: PartnerPaymentTaskSummaryResult;
    partnerPaymentTask: PartnerPaymentTaskSummary;
    partnerPaymentRecordResult: PartnerPaymentRecordSummaryResult;
    partnerPaymentResult: PartnerPaymentResult;
    partnerPayment: PartnerPayment;
    partnerPaymentAssignedTaskCount: number;
    partnerPaymentPooledTaskCount: number;
    partnerPayments: PartnerPayment[],
    partnerPaymentTransactions: PartnerPaymentTransaction[];
    undisbursedKwdsWithdrawals: Withdrawal[];
    undisbursedAtm101Withdrawals: Withdrawal[];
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
    partnerPaymentTransactions: initPartnerPaymentTransactions,
    undisbursedKwdsWithdrawals: initWithdrawals,
    undisbursedAtm101Withdrawals: initWithdrawals,
};
