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
import {
    initReferralPaymentRecipientTransactions,
    ReferralPaymentRecipientTransaction
} from "@app/shared/models/referral-payment-recipient-transaction.model";

export interface ReferralPaymentState {
    referralPaymentTaskResult: ReferralPaymentTaskSummaryResult;
    referralPaymentTask: ReferralPaymentTaskSummary;
    referralPaymentRecordResult: ReferralPaymentRecordSummaryResult;
    referralPaymentResult: ReferralPaymentResult;
    referralPayment: ReferralPayment;
    referralPaymentAssignedTaskCount: number;
    referralPaymentPooledTaskCount: number;
    referralPaymentRecipients: ReferralPaymentRecipient[];
    referralPaymentRecipientTransactions: ReferralPaymentRecipientTransaction[];
}

export const initState: ReferralPaymentState = {
    referralPaymentTaskResult: initReferralPaymentTaskResult,
    referralPaymentTask: initReferralPaymentTaskSummary,
    referralPaymentRecordResult: initReferralPaymentRecordResult,
    referralPaymentResult: initReferralPaymentResult,
    referralPayment: initReferralPayment,
    referralPaymentAssignedTaskCount: 0,
    referralPaymentPooledTaskCount: 0,
    referralPaymentRecipients: initReferralPaymentRecipients,
    referralPaymentRecipientTransactions: initReferralPaymentRecipientTransactions,
};
