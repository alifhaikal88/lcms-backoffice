import {MetaObject} from "@app/shared/models/meta-object.model";

export interface WithdrawalTracker extends MetaObject {
    uuid: string;
    militaryId: string;
    withdrawalNo: string;
    voucherNo:string;
    batchNo:string;
    disbursementNo:string;
    requestedDate:Date;
    processingDate:Date;
    approvedDate:Date;
    submittedDate:Date;
    paidDate:Date;
}

export interface WithdrawalTrackerResult {
    totalSize: number;
    data: WithdrawalTracker[];
}

export const initWithdrawalTracker: WithdrawalTracker = {
    paidDate: undefined, submittedDate: undefined,
    uuid: "",
    approvedDate: undefined,
    batchNo: "",
    disbursementNo: "",
    militaryId: "",
    processingDate: undefined,
    requestedDate: undefined,
    voucherNo: "",
    withdrawalNo: ""
};

export const initWithdrawalTrackers: WithdrawalTracker[] = [];
