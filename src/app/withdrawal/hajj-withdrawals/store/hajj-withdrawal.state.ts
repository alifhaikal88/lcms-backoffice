import {
    initHajjWithdrawal,
    initHajjWithdrawalRecordResult,
    initHajjWithdrawalResult,
    initHajjWithdrawalTaskResult,
    initHajjWithdrawalTaskSummary,
    HajjWithdrawal,
    HajjWithdrawalRecordSummaryResult,
    HajjWithdrawalResult,
    HajjWithdrawalTaskSummary,
    HajjWithdrawalTaskSummaryResult
} from '@app/shared/models/hajj-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";

export interface HajjWithdrawalState {
    hajjWithdrawalTaskResult: HajjWithdrawalTaskSummaryResult;
    hajjWithdrawalTask: HajjWithdrawalTaskSummary;
    hajjWithdrawalRecordResult: HajjWithdrawalRecordSummaryResult;
    hajjWithdrawalResult: HajjWithdrawalResult;
    hajjWithdrawal: HajjWithdrawal;
    hajjWithdrawalAssignedTaskCount: number;
    hajjWithdrawalPooledTaskCount: number;
    hajjWithdrawalDocuments: WithdrawalDocument[];
    hajjWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    hajjWithdrawalTransactions: WithdrawalTransaction[];
    hajjWithdrawalBudget: WithdrawalBudget;
}

export const initState: HajjWithdrawalState = {
    hajjWithdrawalTaskResult: initHajjWithdrawalTaskResult,
    hajjWithdrawalTask: initHajjWithdrawalTaskSummary,
    hajjWithdrawalRecordResult: initHajjWithdrawalRecordResult,
    hajjWithdrawalResult: initHajjWithdrawalResult,
    hajjWithdrawal: initHajjWithdrawal,
    hajjWithdrawalAssignedTaskCount: 0,
    hajjWithdrawalPooledTaskCount: 0,
    hajjWithdrawalDocuments: initWithdrawalDocuments,
    hajjWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    hajjWithdrawalTransactions: initWithdrawalTransactions,
    hajjWithdrawalBudget: initWithdrawalBudget,
};
