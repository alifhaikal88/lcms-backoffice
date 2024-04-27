import {
    EosWithdrawal,
    EosWithdrawalRecordSummaryResult,
    EosWithdrawalResult,
    EosWithdrawalTaskSummary,
    EosWithdrawalTaskSummaryResult,
    initEosWithdrawal,
    initEosWithdrawalRecordResult,
    initEosWithdrawalResult,
    initEosWithdrawalTaskResult,
    initEosWithdrawalTaskSummary
} from '@app/shared/models/eos-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface EosWithdrawalState {
    eosWithdrawalTaskCount: TaskCount;
    eosWithdrawalTaskResult: EosWithdrawalTaskSummaryResult;
    eosWithdrawalTask: EosWithdrawalTaskSummary;
    eosWithdrawalRecordResult: EosWithdrawalRecordSummaryResult;
    eosWithdrawalResult: EosWithdrawalResult;
    eosWithdrawal: EosWithdrawal;
    eosWithdrawalDocuments: WithdrawalDocument[];
    eosWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    eosWithdrawalTransactions: WithdrawalTransaction[];
    eosWithdrawalBudget: WithdrawalBudget;
}

export const initState: EosWithdrawalState = {
    eosWithdrawalTaskCount: initTaskCount,
    eosWithdrawalTaskResult: initEosWithdrawalTaskResult,
    eosWithdrawalTask: initEosWithdrawalTaskSummary,
    eosWithdrawalRecordResult: initEosWithdrawalRecordResult,
    eosWithdrawalResult: initEosWithdrawalResult,
    eosWithdrawal: initEosWithdrawal,
    eosWithdrawalDocuments: initWithdrawalDocuments,
    eosWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    eosWithdrawalTransactions: initWithdrawalTransactions,
    eosWithdrawalBudget: initWithdrawalBudget,
};
