import {
    initReferral,
    initReferralRecordResult,
    initReferralResult,
    initReferralTaskResult,
    initReferralTaskSummary,
    Referral,
    ReferralRecordSummaryResult,
    ReferralResult,
    ReferralTaskSummary,
    ReferralTaskSummaryResult
} from '@app/shared/models/referral.model';
import {initReferralRecipients, ReferralRecipient} from "@app/shared/models/referral-recipient.model";
import {
    initReferralRecipientTransactions,
    ReferralRecipientTransaction
} from "@app/shared/models/referral-recipient-transaction.model";

export interface ReferralState {
    referralTaskResult: ReferralTaskSummaryResult;
    referralTask: ReferralTaskSummary;
    referralRecordResult: ReferralRecordSummaryResult;
    referralResult: ReferralResult;
    referral: Referral;
    referralAssignedTaskCount: number;
    referralPooledTaskCount: number;
    referralRecipients: ReferralRecipient[];
    referralRecipientTransactions: ReferralRecipientTransaction[];
}

export const initState: ReferralState = {
    referralTaskResult: initReferralTaskResult,
    referralTask: initReferralTaskSummary,
    referralRecordResult: initReferralRecordResult,
    referralResult: initReferralResult,
    referral: initReferral,
    referralAssignedTaskCount: 0,
    referralPooledTaskCount: 0,
    referralRecipients: initReferralRecipients,
    referralRecipientTransactions: initReferralRecipientTransactions,
};
