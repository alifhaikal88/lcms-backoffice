import {
    initHousingWithdrawal,
    initHousingWithdrawalRecordResult,
    initHousingWithdrawalResult,
    initHousingWithdrawalTaskResult,
    initHousingWithdrawalTaskSummary,
    HousingWithdrawal,
    HousingWithdrawalRecordSummaryResult,
    HousingWithdrawalResult,
    HousingWithdrawalTaskSummary,
    HousingWithdrawalTaskSummaryResult
} from '@app/shared/models/housing-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";

export interface HousingWithdrawalState {
    housingWithdrawalTaskResult: HousingWithdrawalTaskSummaryResult;
    housingWithdrawalTask: HousingWithdrawalTaskSummary;
    housingWithdrawalRecordResult: HousingWithdrawalRecordSummaryResult;
    housingWithdrawalResult: HousingWithdrawalResult;
    housingWithdrawal: HousingWithdrawal;
    housingWithdrawalAssignedTaskCount: number;
    housingWithdrawalPooledTaskCount: number;
    housingWithdrawalDocuments: WithdrawalDocument[];
    housingWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    housingWithdrawalTransactions: WithdrawalTransaction[];
    housingWithdrawalBudget: WithdrawalBudget;
}

export const initState: HousingWithdrawalState = {
    housingWithdrawalTaskResult: initHousingWithdrawalTaskResult,
    housingWithdrawalTask: initHousingWithdrawalTaskSummary,
    housingWithdrawalRecordResult: initHousingWithdrawalRecordResult,
    housingWithdrawalResult: initHousingWithdrawalResult,
    housingWithdrawal: initHousingWithdrawal,
    housingWithdrawalAssignedTaskCount: 0,
    housingWithdrawalPooledTaskCount: 0,
    housingWithdrawalDocuments: initWithdrawalDocuments,
    housingWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    housingWithdrawalTransactions: initWithdrawalTransactions,
    housingWithdrawalBudget: initWithdrawalBudget,
};
