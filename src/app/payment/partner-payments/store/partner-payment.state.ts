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
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface PartnerPaymentState {
    partnerPaymentTaskCount: TaskCount;
    partnerPaymentTaskResult: PartnerPaymentTaskSummaryResult;
    partnerPaymentTask: PartnerPaymentTaskSummary;
    partnerPaymentRecordResult: PartnerPaymentRecordSummaryResult;
    partnerPaymentResult: PartnerPaymentResult;
    partnerPayment: PartnerPayment;
    partnerPayments: PartnerPayment[],
    partnerPaymentWithdrawals: PartnerPaymentWithdrawal[];
    partnerPaymentTransactions: PartnerPaymentTransaction[];
    undisbursedWithdrawals: Withdrawal[];
}

export const initState: PartnerPaymentState = {
    partnerPaymentTaskCount: initTaskCount,
    partnerPaymentTaskResult: initPartnerPaymentTaskResult,
    partnerPaymentTask: initPartnerPaymentTaskSummary,
    partnerPaymentRecordResult: initPartnerPaymentRecordResult,
    partnerPaymentResult: initPartnerPaymentResult,
    partnerPayment: initPartnerPayment,
    partnerPayments: initPartnerPayments,
    partnerPaymentWithdrawals: initPartnerPaymentWithdrawals,
    partnerPaymentTransactions: initPartnerPaymentTransactions,
    undisbursedWithdrawals: initWithdrawals,
};
