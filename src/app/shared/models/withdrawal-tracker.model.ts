import {MetaObject} from "@app/shared/models/meta-object.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {WithdrawalTrackerStatus} from "@app/shared/models/withdrawal-tracker-status.enum";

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
    trackerStatus:WithdrawalTrackerStatus;
    account: ContributorAccount;
}

export interface WithdrawalTrackerResult {
    totalSize: number;
    data: WithdrawalTracker[];
}

export const initWithdrawalTracker: WithdrawalTracker = {
    trackerStatus: undefined,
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
