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
    initPartnerPaymentWithdrawals,
    PartnerPaymentWithdrawal
} from "@app/shared/models/partner-payment-withdrawal.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";
import {initPaymentDocuments, PaymentDocument} from "@app/shared/models/payment-document.model";
import {initPaymentTransactions, PaymentTransaction} from "@app/shared/models/payment-transaction.model";
import {initWithdrawals, Withdrawal} from "@app/shared/models/withdrawal.model";

export interface PartnerPaymentState {
    partnerPaymentTaskCount: TaskCount;
    partnerPaymentTaskResult: PartnerPaymentTaskSummaryResult;
    partnerPaymentTask: PartnerPaymentTaskSummary;
    partnerPaymentRecordResult: PartnerPaymentRecordSummaryResult;
    partnerPaymentResult: PartnerPaymentResult;
    partnerPayment: PartnerPayment;
    partnerPayments: PartnerPayment[],
    partnerPaymentWithdrawals: PartnerPaymentWithdrawal[];
    partnerPaymentTransactions: PaymentTransaction[];
    partnerPaymentDocuments: PaymentDocument[];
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
    partnerPaymentTransactions: initPaymentTransactions,
    partnerPaymentDocuments: initPaymentDocuments,
    undisbursedWithdrawals: initWithdrawals,
};
