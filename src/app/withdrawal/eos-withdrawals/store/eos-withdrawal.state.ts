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

export interface EosWithdrawalState {
    eosWithdrawalTaskResult: EosWithdrawalTaskSummaryResult;
    eosWithdrawalTask: EosWithdrawalTaskSummary;
    eosWithdrawalRecordResult: EosWithdrawalRecordSummaryResult;
    eosWithdrawalResult: EosWithdrawalResult;
    eosWithdrawal: EosWithdrawal;
    eosWithdrawalAssignedTaskCount: number;
    eosWithdrawalPooledTaskCount: number;
    eosWithdrawalDocuments: WithdrawalDocument[];
    eosWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    eosWithdrawalTransactions: WithdrawalTransaction[];
    eosWithdrawalBudget: WithdrawalBudget;
}

export const initState: EosWithdrawalState = {
    eosWithdrawalTaskResult: initEosWithdrawalTaskResult,
    eosWithdrawalTask: initEosWithdrawalTaskSummary,
    eosWithdrawalRecordResult: initEosWithdrawalRecordResult,
    eosWithdrawalResult: initEosWithdrawalResult,
    eosWithdrawal: initEosWithdrawal,
    eosWithdrawalAssignedTaskCount: 0,
    eosWithdrawalPooledTaskCount: 0,
    eosWithdrawalDocuments: initWithdrawalDocuments,
    eosWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    eosWithdrawalTransactions: initWithdrawalTransactions,
    eosWithdrawalBudget: initWithdrawalBudget,
};
