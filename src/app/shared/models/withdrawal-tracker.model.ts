import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

export interface WithdrawalTracker extends MetaObject {
    uuid: string;
    withdrawalNo: string;
    voucherNo: string;
    batchNo: string;
    disbursementNo: string;
    requestedDate: Date;
    processingDate: Date;
    approvedDate: Date;
    submittedDate: Date;
    paidDate: Date;
    account: ContributorAccount;
}

export interface WithdrawalTrackerResult {
    totalSize: number;
    data: WithdrawalTracker[];
}

export const initWithdrawalTracker: WithdrawalTracker = {
    account: undefined,
    paidDate: undefined, submittedDate: undefined,
    uuid: "",
    approvedDate: undefined,
    batchNo: "",
    disbursementNo: "",
    processingDate: undefined,
    requestedDate: undefined,
    voucherNo: "",
    withdrawalNo: ""
};

export const initWithdrawalTrackers: WithdrawalTracker[] = [];
