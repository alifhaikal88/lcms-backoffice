import {
    initReferralPayment,
    initReferralPaymentRecordResult,
    initReferralPaymentResult,
    initReferralPaymentTaskResult,
    initReferralPaymentTaskSummary,
    ReferralPayment,
    ReferralPaymentRecordSummaryResult,
    ReferralPaymentResult,
    ReferralPaymentTaskSummary,
    ReferralPaymentTaskSummaryResult
} from '@app/shared/models/referral-payment.model';
import {
    initReferralPaymentRecipients,
    ReferralPaymentRecipient
} from "@app/shared/models/referral-payment-recipient.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";
import {
    initPaymentTransactions,
    PaymentTransaction
} from "@app/shared/models/payment-transaction.model";
import {initPaymentDocuments, PaymentDocument} from "@app/shared/models/payment-document.model";

export interface ReferralPaymentState {
    referralPaymentTaskCount: TaskCount;
    referralPaymentTaskResult: ReferralPaymentTaskSummaryResult;
    referralPaymentTask: ReferralPaymentTaskSummary;
    referralPaymentRecordResult: ReferralPaymentRecordSummaryResult;
    referralPaymentResult: ReferralPaymentResult;
    referralPayment: ReferralPayment;
    referralPaymentRecipients: ReferralPaymentRecipient[];
    referralPaymentTransactions: PaymentTransaction[];
    referralPaymentDocuments: PaymentDocument[];
}

export const initState: ReferralPaymentState = {
    referralPaymentTaskCount: initTaskCount,
    referralPaymentTaskResult: initReferralPaymentTaskResult,
    referralPaymentTask: initReferralPaymentTaskSummary,
    referralPaymentRecordResult: initReferralPaymentRecordResult,
    referralPaymentResult: initReferralPaymentResult,
    referralPayment: initReferralPayment,
    referralPaymentRecipients: initReferralPaymentRecipients,
    referralPaymentTransactions: initPaymentTransactions,
    referralPaymentDocuments: initPaymentDocuments,
};
