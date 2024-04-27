import {
    DormantWithdrawal,
    DormantWithdrawalRecordSummaryResult,
    DormantWithdrawalResult,
    DormantWithdrawalTaskSummary,
    DormantWithdrawalTaskSummaryResult,
    initDormantWithdrawal,
    initDormantWithdrawalRecordResult,
    initDormantWithdrawalResult,
    initDormantWithdrawalTaskResult,
    initDormantWithdrawalTaskSummary
} from '@app/shared/models/dormant-withdrawal.model';
import {initWithdrawalBudget, WithdrawalBudget} from "@app/shared/models/withdrawal-budget.model";
import {initWithdrawalDocuments, WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {initWithdrawalTransactions, WithdrawalTransaction} from "@app/shared/models/withdrawal-transaction.model";
import {
    initWithdrawalDocumentChecklists,
    WithdrawalDocumentChecklist
} from "@app/shared/models/withdrawal-document-checklist.model";
import {initTaskCount, TaskCount} from "@app/shared/models/task-count.model";

export interface DormantWithdrawalState {
    dormantWithdrawalTaskResult: DormantWithdrawalTaskSummaryResult;
    dormantWithdrawalTask: DormantWithdrawalTaskSummary;
    dormantWithdrawalRecordResult: DormantWithdrawalRecordSummaryResult;
    dormantWithdrawalResult: DormantWithdrawalResult;
    dormantWithdrawal: DormantWithdrawal;
    dormantWithdrawalTaskCount: TaskCount;
    dormantWithdrawalDocuments: WithdrawalDocument[];
    dormantWithdrawalDocumentChecklists: WithdrawalDocumentChecklist[];
    dormantWithdrawalTransactions: WithdrawalTransaction[];
    dormantWithdrawalBudget: WithdrawalBudget;
}

export const initState: DormantWithdrawalState = {
    dormantWithdrawalTaskResult: initDormantWithdrawalTaskResult,
    dormantWithdrawalTask: initDormantWithdrawalTaskSummary,
    dormantWithdrawalRecordResult: initDormantWithdrawalRecordResult,
    dormantWithdrawalResult: initDormantWithdrawalResult,
    dormantWithdrawal: initDormantWithdrawal,
    dormantWithdrawalTaskCount: initTaskCount,
    dormantWithdrawalDocuments: initWithdrawalDocuments,
    dormantWithdrawalDocumentChecklists: initWithdrawalDocumentChecklists,
    dormantWithdrawalTransactions: initWithdrawalTransactions,
    dormantWithdrawalBudget: initWithdrawalBudget,
};
