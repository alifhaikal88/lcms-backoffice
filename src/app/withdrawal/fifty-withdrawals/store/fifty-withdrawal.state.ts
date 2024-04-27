import {
    FiftyWithdrawal,
    FiftyWithdrawalRecordSummaryResult,
    FiftyWithdrawalResult,
    FiftyWithdrawalTaskSummary,
    FiftyWithdrawalTaskSummaryResult,
    initFiftyWithdrawal,
    initFiftyWithdrawalRecordResult,
    initFiftyWithdrawalResult,
    initFiftyWithdrawalTaskResult,
    initFiftyWithdrawalTaskSummary
} from '@app/shared/models/fifty-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface FiftyWithdrawalState {
    fiftyWithdrawalTaskCount: TaskCount;
    fiftyWithdrawalTaskResult: FiftyWithdrawalTaskSummaryResult;
    fiftyWithdrawalTask: FiftyWithdrawalTaskSummary;
    fiftyWithdrawalRecordResult: FiftyWithdrawalRecordSummaryResult;
    fiftyWithdrawalResult: FiftyWithdrawalResult;
    fiftyWithdrawal: FiftyWithdrawal;
    fiftyWithdrawalDocuments: WithdrawalDocument[];
    fiftyWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    fiftyWithdrawalTransactions: WithdrawalTransaction[];
    fiftyWithdrawalBudget: WithdrawalBudget;
}

export const initState: FiftyWithdrawalState = {
    fiftyWithdrawalTaskCount: initTaskCount,
    fiftyWithdrawalTaskResult: initFiftyWithdrawalTaskResult,
    fiftyWithdrawalTask: initFiftyWithdrawalTaskSummary,
    fiftyWithdrawalRecordResult: initFiftyWithdrawalRecordResult,
    fiftyWithdrawalResult: initFiftyWithdrawalResult,
    fiftyWithdrawal: initFiftyWithdrawal,
    fiftyWithdrawalDocuments: initWithdrawalDocuments,
    fiftyWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    fiftyWithdrawalTransactions: initWithdrawalTransactions,
    fiftyWithdrawalBudget: initWithdrawalBudget,
};
