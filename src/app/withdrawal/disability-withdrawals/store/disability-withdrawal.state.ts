import {
    DisabilityWithdrawal,
    DisabilityWithdrawalRecordSummaryResult,
    DisabilityWithdrawalResult,
    DisabilityWithdrawalTaskSummary,
    DisabilityWithdrawalTaskSummaryResult,
    initDisabilityWithdrawal,
    initDisabilityWithdrawalRecordResult,
    initDisabilityWithdrawalResult,
    initDisabilityWithdrawalTaskResult,
    initDisabilityWithdrawalTaskSummary
} from '@app/shared/models/disability-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";

export interface DisabilityWithdrawalState {
    disabilityWithdrawalTaskResult: DisabilityWithdrawalTaskSummaryResult;
    disabilityWithdrawalTask: DisabilityWithdrawalTaskSummary;
    disabilityWithdrawalRecordResult: DisabilityWithdrawalRecordSummaryResult;
    disabilityWithdrawalResult: DisabilityWithdrawalResult;
    disabilityWithdrawal: DisabilityWithdrawal;
    disabilityWithdrawalAssignedTaskCount: number;
    disabilityWithdrawalPooledTaskCount: number;
    disabilityWithdrawalDocuments: WithdrawalDocument[];
    disabilityWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    disabilityWithdrawalTransactions: WithdrawalTransaction[];
    disabilityWithdrawalBudget: WithdrawalBudget;
}

export const initState: DisabilityWithdrawalState = {
    disabilityWithdrawalTaskResult: initDisabilityWithdrawalTaskResult,
    disabilityWithdrawalTask: initDisabilityWithdrawalTaskSummary,
    disabilityWithdrawalRecordResult: initDisabilityWithdrawalRecordResult,
    disabilityWithdrawalResult: initDisabilityWithdrawalResult,
    disabilityWithdrawal: initDisabilityWithdrawal,
    disabilityWithdrawalAssignedTaskCount: 0,
    disabilityWithdrawalPooledTaskCount: 0,
    disabilityWithdrawalDocuments: initWithdrawalDocuments,
    disabilityWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    disabilityWithdrawalTransactions: initWithdrawalTransactions,
    disabilityWithdrawalBudget: initWithdrawalBudget,
};
