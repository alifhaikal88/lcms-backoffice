import {
    HousingWithdrawal,
    HousingWithdrawalRecordSummaryResult,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult,
    initHousingWithdrawal,
    initHousingWithdrawalRecordResult,
    initHousingWithdrawalResult,
    initHousingWithdrawalTaskResult,
    initHousingWithdrawalTaskSummary
} from '@app/shared/models/housing-withdrawal.model';
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface HousingWithdrawalState {
    housingWithdrawalTaskCount: TaskCount;
    housingWithdrawalTaskResult: HousingWithdrawalTaskSummaryResult;
    housingWithdrawalTask: HousingWithdrawalTaskSummary;
    housingWithdrawalRecordResult: HousingWithdrawalRecordSummaryResult;
    housingWithdrawalResult: HousingWithdrawalResult;
    housingWithdrawal: HousingWithdrawal;
    housingWithdrawalDocuments: WithdrawalDocument[];
    housingWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    housingWithdrawalTransactions: WithdrawalTransaction[];
}

export const initState: HousingWithdrawalState = {
    housingWithdrawalTaskCount: initTaskCount,
    housingWithdrawalTaskResult: initHousingWithdrawalTaskResult,
    housingWithdrawalTask: initHousingWithdrawalTaskSummary,
    housingWithdrawalRecordResult: initHousingWithdrawalRecordResult,
    housingWithdrawalResult: initHousingWithdrawalResult,
    housingWithdrawal: initHousingWithdrawal,
    housingWithdrawalDocuments: initWithdrawalDocuments,
    housingWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    housingWithdrawalTransactions: initWithdrawalTransactions,
};
