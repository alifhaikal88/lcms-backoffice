import {MetaObject} from 'src/app/shared/models/meta-object.model';
import {
    ContributorAccountAllocation,
} from "@app/shared/models/contributor-account-allocation.enum";
import {ContributionCode} from "@app/shared/models/contribution-code.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface ReferralPaymentRecipientEntry extends MetaObject {
    sourceNo: string;
    employeeAmount: number;
    employerAmount: number;
    accountAllocation: ContributorAccountAllocation;
    contributionCode: ContributionCode;
    account: ContributorAccount;
    postedDate: Date | null;
    month: BusinessMonth | null;
}

export interface ReferralPaymentRecipientEntryResult {
    data: ReferralPaymentRecipientEntry[];
    totalSize: number;
    page: number;
}

export const initReferralPaymentRecipientEntries: ReferralPaymentRecipientEntry[] = [];

export const initReferralPaymentRecipientEntry: ReferralPaymentRecipientEntry = {
    account: undefined,
    accountAllocation: undefined, employeeAmount: 0, employerAmount: 0, postedDate: undefined,
    sourceNo: "",
    month: undefined,
    contributionCode: undefined
};

export const initReferralPaymentRecipientEntryResult: ReferralPaymentRecipientEntryResult = {
    data: [], totalSize: 0, page: 0
};


