import {FlowState} from '@app/shared/models/flow-state.enum';
import {Task} from '@app/shared/models/task.model';
import {FlowObject} from '@app/shared/models/flow-object.model';
import {Record} from '@app/shared/models/record.model';
import {initFlowData} from "@app/shared/models/flow-data.model";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {PaymentMethod} from "@app/shared/models/payment-method.enum";
import {WithdrawalType} from "@app/shared/models/withdrawal-type.enum";
import {WithdrawalSource} from "@app/shared/models/withdrawal-source.enum";
import {WithdrawalStatus} from "@app/shared/models/withdrawal-status.enum";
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
